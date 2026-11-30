import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { AdoptionDraft, AdoptionProposal, ReviewStory, UserProfile } from '../types';

export interface FirestoreUserData {
  uid: string;
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
  city: string;
  memberSince: string;
  avatarUrl: string;
  verified: boolean;
  favoritePetIds: string[];
  readinessPillars: { p1: boolean; p2: boolean; p3: boolean; p4: boolean };
  isDark: boolean;
  notifyNewPets: boolean;
  notifyProcess: boolean;
}

const truncate = (val: string, max: number): string => val.slice(0, max);

const formatTimestampLabel = (ts: unknown, fallback: string): string => {
  if (ts instanceof Timestamp) {
    const d = ts.toDate();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `Em ${d.toLocaleDateString('pt-BR')} às ${hh}:${mm}`;
  }
  return fallback;
};

export async function ensureUserDocument(
  firebaseUser: User,
  defaults: {
    profile: UserProfile;
    favoriteIds: string[];
    readinessPillars: Record<1 | 2 | 3 | 4, boolean>;
    isDark: boolean;
  }
): Promise<void> {
  const path = `users/${firebaseUser.uid}`;
  try {
    const ref = doc(db, 'users', firebaseUser.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const displayName = truncate(
        (firebaseUser.displayName || defaults.profile.name || 'Adotante Aumigo').trim(),
        120
      );
      const email = truncate((firebaseUser.email || defaults.profile.email).trim(), 160);
      const avatarUrl = truncate(firebaseUser.photoURL || defaults.profile.avatarUrl, 1000);
      const nowYear = new Date().getFullYear();

      await setDoc(ref, {
        uid: firebaseUser.uid,
        name: displayName,
        email,
        phone: truncate(defaults.profile.phone, 40),
        neighborhood: truncate(defaults.profile.neighborhood, 100),
        city: truncate(defaults.profile.city, 100),
        memberSince: truncate(`Desde ${nowYear}`, 40),
        avatarUrl,
        verified: Boolean(firebaseUser.emailVerified),
        favoritePetIds: defaults.favoriteIds.slice(0, 50),
        readinessPillars: {
          p1: Boolean(defaults.readinessPillars[1]),
          p2: Boolean(defaults.readinessPillars[2]),
          p3: Boolean(defaults.readinessPillars[3]),
          p4: Boolean(defaults.readinessPillars[4]),
        },
        isDark: Boolean(defaults.isDark),
        notifyNewPets: true,
        notifyProcess: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeUserProfile(
  uid: string,
  onData: (data: FirestoreUserData | null) => void
): () => void {
  const path = `users/${uid}`;
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      const d = snap.data();
      onData({
        uid: String(d.uid || uid),
        name: String(d.name || ''),
        email: String(d.email || ''),
        phone: String(d.phone || ''),
        neighborhood: String(d.neighborhood || ''),
        city: String(d.city || ''),
        memberSince: String(d.memberSince || ''),
        avatarUrl: String(d.avatarUrl || ''),
        verified: Boolean(d.verified),
        favoritePetIds: Array.isArray(d.favoritePetIds)
          ? d.favoritePetIds.map(String).slice(0, 50)
          : [],
        readinessPillars: {
          p1: Boolean(d.readinessPillars?.p1),
          p2: Boolean(d.readinessPillars?.p2),
          p3: Boolean(d.readinessPillars?.p3),
          p4: Boolean(d.readinessPillars?.p4),
        },
        isDark: Boolean(d.isDark),
        notifyNewPets: d.notifyNewPets !== false,
        notifyProcess: d.notifyProcess !== false,
      });
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export async function updateUserProfileFields(
  uid: string,
  patch: Partial<{
    name: string;
    phone: string;
    neighborhood: string;
    city: string;
    avatarUrl: string;
    favoritePetIds: string[];
    readinessPillars: { p1: boolean; p2: boolean; p3: boolean; p4: boolean };
    isDark: boolean;
    notifyNewPets: boolean;
    notifyProcess: boolean;
  }>
): Promise<void> {
  const path = `users/${uid}`;
  const sanitized: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.name !== undefined) sanitized.name = truncate(patch.name.trim() || 'Adotante', 120);
  if (patch.phone !== undefined) sanitized.phone = truncate(patch.phone.trim(), 40);
  if (patch.neighborhood !== undefined)
    sanitized.neighborhood = truncate(patch.neighborhood.trim(), 100);
  if (patch.city !== undefined) sanitized.city = truncate(patch.city.trim(), 100);
  if (patch.avatarUrl !== undefined) sanitized.avatarUrl = truncate(patch.avatarUrl, 1000);
  if (patch.favoritePetIds !== undefined)
    sanitized.favoritePetIds = patch.favoritePetIds.slice(0, 50).map((id) => truncate(id, 64));
  if (patch.readinessPillars !== undefined) sanitized.readinessPillars = patch.readinessPillars;
  if (patch.isDark !== undefined) sanitized.isDark = Boolean(patch.isDark);
  if (patch.notifyNewPets !== undefined) sanitized.notifyNewPets = Boolean(patch.notifyNewPets);
  if (patch.notifyProcess !== undefined) sanitized.notifyProcess = Boolean(patch.notifyProcess);

  try {
    await updateDoc(doc(db, 'users', uid), sanitized);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeUserDrafts(
  uid: string,
  onData: (drafts: Record<string, AdoptionDraft>) => void
): () => void {
  const path = `users/${uid}/drafts`;
  const q = query(collection(db, 'users', uid, 'drafts'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, AdoptionDraft> = {};
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const petId = String(d.petId || docSnap.id);
        next[petId] = {
          petId,
          fullName: String(d.fullName || ''),
          phone: String(d.phone || ''),
          neighborhood: String(d.neighborhood || ''),
          city: String(d.city || ''),
          housingType: d.housingType || 'casa_quintal',
          otherPets: d.otherPets || 'cao',
          household: d.household || 'adultos_criancas',
          motivation: String(d.motivation || ''),
          aloneTime: d.aloneTime || 'home_office',
          walkRoutine: d.walkRoutine || '2_3_vezes',
          sleepSpot: d.sleepSpot || 'dentro_quarto',
          vetBudgetAgreed: Boolean(d.vetBudgetAgreed),
          emergencyNetworkAgreed: Boolean(d.emergencyNetworkAgreed),
          adaptationPlan: String(d.adaptationPlan || ''),
          termsAccepted: Boolean(d.termsAccepted),
          whatsappAuthorized: Boolean(d.whatsappAuthorized),
          updatedAt: formatTimestampLabel(d.updatedAt, new Date().toISOString()),
        };
      });
      onData(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function saveUserDraft(uid: string, draft: AdoptionDraft): Promise<void> {
  const path = `users/${uid}/drafts/${draft.petId}`;
  try {
    const ref = doc(db, 'users', uid, 'drafts', draft.petId);
    const existingSnap = await getDoc(ref);
    const payload = {
      fullName: truncate(draft.fullName, 120),
      phone: truncate(draft.phone, 40),
      neighborhood: truncate(draft.neighborhood, 100),
      city: truncate(draft.city, 100),
      housingType: draft.housingType,
      otherPets: draft.otherPets,
      household: draft.household,
      motivation: truncate(draft.motivation, 600),
      aloneTime: draft.aloneTime,
      walkRoutine: draft.walkRoutine,
      sleepSpot: draft.sleepSpot,
      vetBudgetAgreed: Boolean(draft.vetBudgetAgreed),
      emergencyNetworkAgreed: Boolean(draft.emergencyNetworkAgreed),
      adaptationPlan: truncate(draft.adaptationPlan, 600),
      termsAccepted: Boolean(draft.termsAccepted),
      whatsappAuthorized: Boolean(draft.whatsappAuthorized),
      updatedAt: serverTimestamp(),
    };

    if (existingSnap.exists()) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, {
        userId: uid,
        petId: truncate(draft.petId, 64),
        ...payload,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteUserDraft(uid: string, petId: string): Promise<void> {
  const path = `users/${uid}/drafts/${petId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'drafts', petId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeUserProposals(
  uid: string,
  onData: (proposals: AdoptionProposal[]) => void
): () => void {
  const path = 'proposals';
  const q = query(collection(db, 'proposals'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: { createdMs: number; proposal: AdoptionProposal }[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const createdMs = d.createdAt instanceof Timestamp ? d.createdAt.toMillis() : 0;
        const petId = String(d.petId || 'mel');
        items.push({
          createdMs,
          proposal: {
            id: docSnap.id,
            protocol: String(d.protocol || '#AUM-2026-0000'),
            petId,
            petName: String(d.petName || ''),
            petImage: String(d.petImage || ''),
            petMeta: String(d.petMeta || ''),
            ngoName: String(d.ngoName || ''),
            submittedAt: String(d.submittedAt || ''),
            currentStep: Number(d.currentStep || 2),
            statusLabel: String(d.statusLabel || 'Em Análise pela ONG'),
            stepSubtitle: String(d.stepSubtitle || 'Análise de questionário'),
            progressPercent: Number(d.progressPercent || 50),
            draft: {
              petId,
              fullName: String(d.fullName || ''),
              phone: String(d.phone || ''),
              neighborhood: String(d.neighborhood || ''),
              city: String(d.city || ''),
              housingType: d.housingType || 'casa_quintal',
              otherPets: d.otherPets || 'cao',
              household: d.household || 'adultos_criancas',
              motivation: String(d.motivation || ''),
              aloneTime: d.aloneTime || 'home_office',
              walkRoutine: d.walkRoutine || '2_3_vezes',
              sleepSpot: d.sleepSpot || 'dentro_quarto',
              vetBudgetAgreed: Boolean(d.vetBudgetAgreed),
              emergencyNetworkAgreed: Boolean(d.emergencyNetworkAgreed),
              adaptationPlan: String(d.adaptationPlan || ''),
              termsAccepted: Boolean(d.termsAccepted),
              whatsappAuthorized: Boolean(d.whatsappAuthorized),
              updatedAt: formatTimestampLabel(d.updatedAt, ''),
            },
          },
        });
      });
      items.sort((a, b) => b.createdMs - a.createdMs);
      onData(items.map((i) => i.proposal));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function createProposalInFirestore(
  uid: string,
  proposal: AdoptionProposal
): Promise<void> {
  const path = `proposals/${proposal.id}`;
  try {
    await setDoc(doc(db, 'proposals', proposal.id), {
      userId: uid,
      protocol: truncate(proposal.protocol, 32),
      petId: truncate(proposal.petId, 64),
      petName: truncate(proposal.petName, 80),
      petImage: truncate(proposal.petImage, 1000),
      petMeta: truncate(proposal.petMeta, 120),
      ngoName: truncate(proposal.ngoName, 120),
      submittedAt: truncate(proposal.submittedAt, 60),
      currentStep: 2,
      statusLabel: 'Em Análise pela ONG',
      stepSubtitle: truncate(proposal.stepSubtitle, 120),
      progressPercent: 50,
      fullName: truncate(proposal.draft.fullName.trim() || 'Adotante', 120),
      phone: truncate(proposal.draft.phone.trim() || '(11) 99999-9999', 40),
      neighborhood: truncate(proposal.draft.neighborhood.trim() || 'Centro', 100),
      city: truncate(proposal.draft.city.trim() || 'São Paulo, SP', 100),
      housingType: proposal.draft.housingType,
      otherPets: proposal.draft.otherPets,
      household: proposal.draft.household,
      motivation: truncate(proposal.draft.motivation, 600),
      aloneTime: proposal.draft.aloneTime,
      walkRoutine: proposal.draft.walkRoutine,
      sleepSpot: proposal.draft.sleepSpot,
      vetBudgetAgreed: Boolean(proposal.draft.vetBudgetAgreed),
      emergencyNetworkAgreed: Boolean(proposal.draft.emergencyNetworkAgreed),
      adaptationPlan: truncate(proposal.draft.adaptationPlan, 600),
      termsAccepted: true,
      whatsappAuthorized: Boolean(proposal.draft.whatsappAuthorized),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelProposalInFirestore(proposalId: string): Promise<void> {
  const path = `proposals/${proposalId}`;
  try {
    await updateDoc(doc(db, 'proposals', proposalId), {
      statusLabel: 'Cancelada',
      stepSubtitle: 'Cancelada pelo adotante',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribePublicReviews(
  onData: (reviews: (ReviewStory & { isCloud: boolean })[]) => void
): () => void {
  const path = 'reviews';
  return onSnapshot(
    collection(db, 'reviews'),
    (snapshot) => {
      const items: { createdMs: number; review: ReviewStory & { isCloud: boolean } }[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const createdMs = d.createdAt instanceof Timestamp ? d.createdAt.toMillis() : 0;
        items.push({
          createdMs,
          review: {
            id: docSnap.id,
            authorTitle: String(d.authorTitle || ''),
            petSubtitle: String(d.petSubtitle || ''),
            category: d.category === 'gato' ? 'gato' : 'cachorro',
            rating: Number(d.rating || 5),
            quote: String(d.quote || ''),
            ngoName: String(d.ngoName || ''),
            avatarUrl: String(d.avatarUrl || ''),
            photoUrl: d.photoUrl ? String(d.photoUrl) : undefined,
            helpfulCount: Number(d.helpfulCount || 0),
            hasPhoto: Boolean(d.hasPhoto),
            isCloud: true,
          },
        });
      });
      items.sort((a, b) => b.createdMs - a.createdMs);
      onData(items.map((i) => i.review));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function createReviewInFirestore(uid: string, review: ReviewStory): Promise<void> {
  const path = `reviews/${review.id}`;
  const rawQuote = review.quote.trim();
  const safeQuote = rawQuote.length >= 5 ? rawQuote : `"${rawQuote}" — Adotado com amor`;

  try {
    await setDoc(doc(db, 'reviews', review.id), {
      authorId: uid,
      authorTitle: truncate(review.authorTitle.trim() || 'Tutor & Pet', 100),
      petSubtitle: truncate(review.petSubtitle.trim() || 'Aumigo • Agora', 100),
      category: review.category === 'gato' ? 'gato' : 'cachorro',
      rating: Math.min(5, Math.max(1, Math.round(review.rating))),
      quote: truncate(safeQuote, 800),
      ngoName: truncate(review.ngoName.trim() || 'ONG Patinhas de Luz', 120),
      avatarUrl: truncate(review.avatarUrl, 1000),
      helpfulCount: 1,
      hasPhoto: Boolean(review.hasPhoto && review.photoUrl),
      ...(review.photoUrl ? { photoUrl: truncate(review.photoUrl, 1000) } : {}),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function checkUserLikedCloudReview(uid: string, reviewId: string): Promise<boolean> {
  const path = `reviews/${reviewId}/helpful/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'reviews', reviewId, 'helpful', uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function toggleCloudReviewHelpful(
  uid: string,
  reviewId: string,
  currentlyLiked: boolean,
  currentHelpfulCount: number
): Promise<boolean> {
  const path = `reviews/${reviewId}/helpful/${uid}`;
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    const helpfulRef = doc(db, 'reviews', reviewId, 'helpful', uid);
    const helpfulSnap = await getDoc(helpfulRef);
    const actuallyLiked = helpfulSnap.exists();

    const batch = writeBatch(db);
    if (actuallyLiked) {
      batch.delete(helpfulRef);
      batch.update(reviewRef, {
        helpfulCount: Math.max(0, currentHelpfulCount - 1),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(helpfulRef, {
        userId: uid,
        createdAt: serverTimestamp(),
      });
      batch.update(reviewRef, {
        helpfulCount: currentHelpfulCount + 1,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return !actuallyLiked;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return currentlyLiked;
  }
}
