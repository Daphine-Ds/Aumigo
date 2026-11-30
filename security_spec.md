# Aumigo Security Specification (Phase 0)

## 1. Data Invariants

1. **PII Isolation**: Adopter `email`, `phone`, `neighborhood`, and `city` stored in `/users/{userId}` and `/proposals/{proposalId}` are readable ONLY by the document owner (`request.auth.uid`) or a verified platform admin (`isAdmin()`). `allow list` on `/users` is strictly forbidden.
2. **Identity & Ownership Integrity**: Every user-owned document (`users`, `drafts`, `proposals`, `reviews`, `helpful` markers) must bind its owner field (`uid`, `userId`, `authorId`) to `request.auth.uid` on creation, require `request.auth.token.email_verified == true`, and keep the owner field immutable on update.
3. **Master Gate on Subcollections**:
   - A draft at `/users/{userId}/drafts/{petId}` cannot exist or be modified unless the parent `/users/{userId}` document exists and belongs to `request.auth.uid`.
   - A helpful vote at `/reviews/{reviewId}/helpful/{userId}` cannot be created or deleted unless the parent `/reviews/{reviewId}` exists AND `helpfulCount` on `/reviews/{reviewId}` is atomically incremented/decremented in the same batch (`getAfter()` / `existsAfter()`).
4. **Strict Schema & Volumetric Bounds**: All strings enforce `.size()` limits, IDs match `^[a-zA-Z0-9_-]+$` (`<= 128` chars), bounded arrays (`favoritePetIds`) limit size (`<= 50`), and shadow fields are rejected via `keys().hasAll(...) && keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update.
5. **Terminal State Locking**: Once a proposal reaches `'Aprovada'` or `'Cancelada'`, non-admin users cannot modify it. Non-admins cannot self-approve proposals or alter `currentStep` / `progressPercent`.
6. **Temporal Integrity**: All `createdAt` and `updatedAt` fields must equal `request.time` on creation; `createdAt` is immutable and `updatedAt == request.time` on updates.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Identity Spoofing on Profile Create**: Creating `/users/victim_uid` with `uid: "victim_uid"` while signed in as `attacker_uid` -> `PERMISSION_DENIED`.
2. **Shadow / Ghost Field Injection (Privilege Escalation)**: Creating `/users/{uid}` with extra field `isAdmin: true` or `role: "admin"` -> `PERMISSION_DENIED` (`hasOnly` rejection).
3. **Unverified Email Spoofing**: Writing any document with `email_verified: false` -> `PERMISSION_DENIED`.
4. **Cross-User PII Read**: Calling `getDoc` on `/users/other_uid` or `/proposals/other_prop` as a non-owner -> `PERMISSION_DENIED`.
5. **Blanket List Query Scraping**: Listing `/proposals` without `where('userId', '==', uid)` -> `PERMISSION_DENIED` (`resource.data.userId == request.auth.uid` enforced by rule).
6. **ID Poisoning Attack**: Writing `/proposals/` with a 1,500-char ID or invalid characters (`../admin`) -> `PERMISSION_DENIED` (`isValidId()` guard).
7. **Denial-of-Wallet String Bloat**: Sending a 500KB string in `motivation`, `adaptationPlan`, or `quote` -> `PERMISSION_DENIED` (`.size()` limits).
8. **Unbounded Array Flood**: Sending 500 elements in `favoritePetIds` or non-string entries -> `PERMISSION_DENIED` (`favoritePetIds.size() <= 50` and element guard).
9. **Proposal Self-Approval / State Shortcutting**: Updating own proposal's `statusLabel` to `'Aprovada'` or `currentStep: 4` -> `PERMISSION_DENIED` (tier 2 owner action only allows canceling).
10. **Terminal State Tampering**: Attempting to reopen or edit a proposal whose `statusLabel == 'Aprovada'` or `'Cancelada'` -> `PERMISSION_DENIED`.
11. **Desync Helpful Counter Tampering**: Incrementing `helpfulCount` on `/reviews/{id}` without creating `/reviews/{id}/helpful/{uid}` in the same atomic batch, or setting `helpfulCount: 999999` -> `PERMISSION_DENIED` (`existsAfter` & `+1/-1` invariant).
12. **Client Timestamp Forgery**: Creating or updating any document with a backdated `createdAt` or `updatedAt` (`!== request.time`) -> `PERMISSION_DENIED`.
