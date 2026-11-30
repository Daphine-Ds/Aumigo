import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  EditProfileModal,
  NgoChatModal,
  NgoProfileModal,
  PreferencesModal,
  WriteReviewModal,
} from './components/Modals';
import { AppFooter, BottomNavBar, DesktopHeader } from './components/Navigation';
import {
  createInitialDraft,
  DEFAULT_USER_PROFILE,
  INITIAL_PROPOSALS,
  NGOS,
  PETS,
  REVIEWS,
} from './data/mockData';
import { auth, googleProvider } from './firebase';
import { AdoptCatalogScreen } from './screens/AdoptCatalogScreen';
import { ProposalFlowScreen, ProposalSuccessScreen } from './screens/AdoptionFlowScreens';
import { LoginScreen, RegisterScreen } from './screens/AuthScreens';
import { HowItWorksScreen } from './screens/HowItWorksScreen';
import { PetDetailScreen } from './screens/PetDetailScreen';
import { ProcessesScreen } from './screens/ProcessesScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { PillarId, ReadinessQuizScreen } from './screens/ReadinessQuizScreen';
import { ReviewsScreen } from './screens/ReviewsScreen';
import { SplashScreen } from './screens/SplashScreen';
import {
  cancelProposalInFirestore,
  checkUserLikedCloudReview,
  createProposalInFirestore,
  createReviewInFirestore,
  deleteUserDraft,
  ensureUserDocument,
  saveUserDraft,
  subscribePublicReviews,
  subscribeUserDrafts,
  subscribeUserProfile,
  subscribeUserProposals,
  toggleCloudReviewHelpful,
  updateUserProfileFields,
} from './services/firestoreService';
import {
  AdoptionDraft,
  AdoptionProposal,
  NGO,
  Pet,
  ReviewStory,
  ScreenRoute,
  UserProfile,
} from './types';

function readStoredState<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<ScreenRoute>('adopt');
  const [previousRoute, setPreviousRoute] = useState<ScreenRoute>('adopt');

  // Firebase Auth readiness
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => readStoredState('aumigo_dark_mode', false));
  const [selectedPetId, setSelectedPetId] = useState<string>('mel');
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStoredState('aumigo_favorites', ['mel', 'luna'])
  );
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);
  const [ngoFilter, setNgoFilter] = useState<string | null>(null);

  const [user, setUser] = useState<UserProfile>(() =>
    readStoredState('aumigo_user', DEFAULT_USER_PROFILE)
  );
  const [draftsByPetId, setDraftsByPetId] = useState<Record<string, AdoptionDraft>>(() =>
    readStoredState('aumigo_drafts', {})
  );
  const [proposals, setProposals] = useState<AdoptionProposal[]>(() =>
    readStoredState('aumigo_proposals', INITIAL_PROPOSALS)
  );
  const [cloudProposals, setCloudProposals] = useState<AdoptionProposal[]>([]);
  const [cloudDrafts, setCloudDrafts] = useState<Record<string, AdoptionDraft>>({});
  const [cloudReviews, setCloudReviews] = useState<(ReviewStory & { isCloud: boolean })[]>([]);
  const [latestProposalId, setLatestProposalId] = useState<string>(INITIAL_PROPOSALS[0].id);

  const [localReviews, setLocalReviews] = useState<ReviewStory[]>(() =>
    readStoredState('aumigo_reviews', REVIEWS)
  );
  const [likedReviewIds, setLikedReviewIds] = useState<string[]>(() =>
    readStoredState('aumigo_liked_reviews', ['rev-1'])
  );

  const [readinessPillars, setReadinessPillars] = useState<Record<PillarId, boolean>>(() =>
    readStoredState('aumigo_readiness', { 1: false, 2: false, 3: false, 4: false })
  );

  // Modals & Toast
  const [chatContext, setChatContext] = useState<{ ngoName: string; petName?: string } | null>(
    null
  );
  const [selectedNgo, setSelectedNgo] = useState<NGO | null>(null);
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const latestDefaultsRef = useRef({ user, favoriteIds, readinessPillars, isDark });
  latestDefaultsRef.current = { user, favoriteIds, readinessPillars, isDark };

  const isAuthenticated = Boolean(firebaseUser && firebaseUser.emailVerified);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      setAuthReady(true);

      if (fbUser && fbUser.emailVerified) {
        try {
          await ensureUserDocument(fbUser, {
            profile: latestDefaultsRef.current.user,
            favoriteIds: latestDefaultsRef.current.favoriteIds,
            readinessPillars: latestDefaultsRef.current.readinessPillars,
            isDark: latestDefaultsRef.current.isDark,
          });
        } catch (err) {
          console.error('Failed to ensure user document:', err);
        }
      } else {
        setCloudProposals([]);
        setCloudDrafts({});
        setCloudReviews([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Firestore real-time subscriptions when auth is ready and user is authenticated
  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified) {
      return;
    }

    const uid = firebaseUser.uid;
    const unsubProfile = subscribeUserProfile(uid, (cloudUser) => {
      if (!cloudUser) return;
      setUser((prev) => ({
        ...prev,
        name: cloudUser.name || prev.name,
        email: cloudUser.email || prev.email,
        phone: cloudUser.phone || prev.phone,
        neighborhood: cloudUser.neighborhood || prev.neighborhood,
        city: cloudUser.city || prev.city,
        memberSince: cloudUser.memberSince || prev.memberSince,
        avatarUrl: cloudUser.avatarUrl || prev.avatarUrl,
        verified: cloudUser.verified,
      }));
      setFavoriteIds(cloudUser.favoritePetIds);
      setReadinessPillars({
        1: cloudUser.readinessPillars.p1,
        2: cloudUser.readinessPillars.p2,
        3: cloudUser.readinessPillars.p3,
        4: cloudUser.readinessPillars.p4,
      });
      setIsDark(cloudUser.isDark);
    });

    const unsubDrafts = subscribeUserDrafts(uid, (nextDrafts) => {
      setCloudDrafts(nextDrafts);
    });

    const unsubProposals = subscribeUserProposals(uid, (nextProposals) => {
      setCloudProposals(nextProposals);
    });

    const unsubReviews = subscribePublicReviews(async (nextReviews) => {
      setCloudReviews(nextReviews);
      const likedFlags = await Promise.all(
        nextReviews.map(async (rev) => {
          try {
            const liked = await checkUserLikedCloudReview(uid, rev.id);
            return liked ? rev.id : null;
          } catch {
            return null;
          }
        })
      );
      const cloudLikedIds = likedFlags.filter((id): id is string => Boolean(id));
      setLikedReviewIds((prev) => {
        const localOnly = prev.filter((id) => !nextReviews.some((r) => r.id === id));
        return Array.from(new Set([...localOnly, ...cloudLikedIds]));
      });
    });

    return () => {
      unsubProfile();
      unsubDrafts();
      unsubProposals();
      unsubReviews();
    };
  }, [authReady, firebaseUser]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('aumigo_dark_mode', JSON.stringify(isDark));
    } catch {
      // Ignore storage errors in private frames
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem('aumigo_favorites', JSON.stringify(favoriteIds));
      window.localStorage.setItem('aumigo_user', JSON.stringify(user));
      window.localStorage.setItem('aumigo_drafts', JSON.stringify(draftsByPetId));
      window.localStorage.setItem('aumigo_proposals', JSON.stringify(proposals));
      window.localStorage.setItem('aumigo_reviews', JSON.stringify(localReviews));
      window.localStorage.setItem('aumigo_liked_reviews', JSON.stringify(likedReviewIds));
      window.localStorage.setItem('aumigo_readiness', JSON.stringify(readinessPillars));
    } catch {
      // Ignore storage errors
    }
  }, [favoriteIds, user, draftsByPetId, proposals, localReviews, likedReviewIds, readinessPillars]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigate = (route: ScreenRoute) => {
    setPreviousRoute(currentRoute);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        showToast(`Conectado como ${result.user.displayName || result.user.email}!`);
        if (currentRoute === 'login' || currentRoute === 'register' || currentRoute === 'splash') {
          navigate('adopt');
        }
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : '';
      if (msg.includes('popup-closed-by-user')) {
        showToast('Login com Google cancelado.');
      } else {
        showToast('Não foi possível entrar com Google. Verifique se pop-ups estão liberados.');
      }
    }
  };

  const handleSignOut = async () => {
    if (firebaseUser) {
      await signOut(auth);
      showToast('Você saiu da sua conta Google.');
    }
    navigate('splash');
  };

  const effectiveDraftsByPetId = isAuthenticated ? cloudDrafts : draftsByPetId;
  const activeProposals = isAuthenticated ? cloudProposals : proposals;

  const cloudReviewIdSet = useMemo(
    () => new Set(cloudReviews.map((r) => r.id)),
    [cloudReviews]
  );

  const combinedReviews = useMemo(() => {
    const merged = [...cloudReviews, ...localReviews.filter((r) => !cloudReviewIdSet.has(r.id))];
    return merged;
  }, [cloudReviews, localReviews, cloudReviewIdSet]);

  const selectedPet = useMemo(
    () => PETS.find((p) => p.id === selectedPetId) ?? PETS[1],
    [selectedPetId]
  );

  const activeDraft = useMemo<AdoptionDraft>(() => {
    return effectiveDraftsByPetId[selectedPet.id] ?? createInitialDraft(selectedPet.id, user);
  }, [effectiveDraftsByPetId, selectedPet.id, user]);

  const savedDraftsList = useMemo(
    () => Object.values(effectiveDraftsByPetId),
    [effectiveDraftsByPetId]
  );

  const readinessCompletedCount = useMemo(
    () => Object.values(readinessPillars).filter(Boolean).length,
    [readinessPillars]
  );

  const activeSuccessProposal = useMemo(
    () =>
      activeProposals.find((p) => p.id === latestProposalId) ??
      activeProposals[0] ??
      INITIAL_PROPOSALS[0],
    [activeProposals, latestProposalId]
  );

  const handleToggleFavorite = async (petId: string) => {
    const pet = PETS.find((p) => p.id === petId);
    const exists = favoriteIds.includes(petId);
    const nextFavorites = exists
      ? favoriteIds.filter((id) => id !== petId)
      : [...favoriteIds, petId];

    setFavoriteIds(nextFavorites);
    if (pet) {
      showToast(exists ? `${pet.name} removido dos favoritos.` : `${pet.name} adicionado aos favoritos!`);
    }

    if (firebaseUser && firebaseUser.emailVerified) {
      await updateUserProfileFields(firebaseUser.uid, { favoritePetIds: nextFavorites });
    }
  };

  const handleSelectPet = (petId: string) => {
    setSelectedPetId(petId);
    navigate('pet-detail');
  };

  const handleStartAdoption = (petId: string) => {
    setSelectedPetId(petId);
    if (!effectiveDraftsByPetId[petId]) {
      const initial = createInitialDraft(petId, user);
      if (isAuthenticated) {
        setCloudDrafts((prev) => ({ ...prev, [petId]: initial }));
      } else {
        setDraftsByPetId((prev) => ({ ...prev, [petId]: initial }));
      }
    }
    navigate('proposal-step-1');
  };

  const handleUpdateDraft = (patch: Partial<AdoptionDraft>) => {
    const base = effectiveDraftsByPetId[selectedPet.id] ?? createInitialDraft(selectedPet.id, user);
    const updated: AdoptionDraft = {
      ...base,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    if (isAuthenticated) {
      setCloudDrafts((prev) => ({ ...prev, [selectedPet.id]: updated }));
    } else {
      setDraftsByPetId((prev) => ({ ...prev, [selectedPet.id]: updated }));
    }
  };

  const handleSaveDraft = async () => {
    const draftToSave: AdoptionDraft = {
      ...(effectiveDraftsByPetId[selectedPet.id] ?? createInitialDraft(selectedPet.id, user)),
      updatedAt: new Date().toISOString(),
    };

    if (firebaseUser && firebaseUser.emailVerified) {
      await saveUserDraft(firebaseUser.uid, draftToSave);
      showToast(`Rascunho para ${selectedPet.name} salvo na nuvem!`);
    } else {
      setDraftsByPetId((prev) => ({
        ...prev,
        [selectedPet.id]: draftToSave,
      }));
      showToast(`Rascunho para ${selectedPet.name} salvo! Entre com Google para sincronizar.`);
    }
  };

  const handleSubmitProposal = async () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const newProposal: AdoptionProposal = {
      id: `prop-${Date.now()}`,
      protocol: `#AUM-2026-${randomNum}`,
      petId: selectedPet.id,
      petName: selectedPet.name,
      petImage: selectedPet.image,
      petMeta: `${selectedPet.sex} • ${selectedPet.ageLabel} • Porte ${selectedPet.size}`,
      ngoName: selectedPet.ngoName,
      submittedAt: `Hoje às ${hh}:${mm}`,
      currentStep: 2,
      statusLabel: 'Em Análise pela ONG',
      stepSubtitle: 'Análise de questionário',
      progressPercent: 50,
      draft: activeDraft,
    };

    if (firebaseUser && firebaseUser.emailVerified) {
      await createProposalInFirestore(firebaseUser.uid, newProposal);
      if (cloudDrafts[selectedPet.id]) {
        await deleteUserDraft(firebaseUser.uid, selectedPet.id);
      }
      setLatestProposalId(newProposal.id);
      showToast(`Proposta ${newProposal.protocol} enviada para ${selectedPet.ngoName}!`);
    } else {
      setProposals((prev) => [newProposal, ...prev]);
      setLatestProposalId(newProposal.id);
      setDraftsByPetId((prev) => {
        const next = { ...prev };
        delete next[selectedPet.id];
        return next;
      });
      showToast(`Proposta ${newProposal.protocol} salva localmente!`);
    }
    navigate('proposal-success');
  };

  const handleCancelProposal = async (proposalId: string) => {
    if (firebaseUser && firebaseUser.emailVerified) {
      await cancelProposalInFirestore(proposalId);
      showToast('Solicitação cancelada.');
    } else {
      setProposals((prev) =>
        prev.map((p) =>
          p.id === proposalId
            ? { ...p, statusLabel: 'Cancelada', stepSubtitle: 'Cancelada pelo adotante' }
            : p
        )
      );
      showToast('Solicitação cancelada.');
    }
  };

  const handleSharePet = async (pet: Pet) => {
    const text = `Conheça ${pet.name} (${pet.ageLabel}) disponível para adoção responsável na ${pet.ngoName} pelo Aumigo!`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `Adote ${pet.name} - Aumigo`, text });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      showToast(`Link de ${pet.name} copiado para compartilhar!`);
    } catch {
      showToast(`Link de ${pet.name} pronto para compartilhar!`);
    }
  };

  const handleShareReview = async (review: ReviewStory) => {
    const text = `História inspiradora no Aumigo: ${review.authorTitle} (${review.ngoName}) — ${review.quote}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: review.authorTitle, text });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      showToast(`Relato de ${review.authorTitle} copiado!`);
    } catch {
      showToast(`Relato de ${review.authorTitle} pronto para compartilhar!`);
    }
  };

  const handleToggleHelpful = async (reviewId: string) => {
    const isCurrentlyLiked = likedReviewIds.includes(reviewId);

    if (cloudReviewIdSet.has(reviewId)) {
      if (!firebaseUser || !firebaseUser.emailVerified) {
        showToast('Entre com Google para marcar relatos publicados como úteis.');
        return;
      }
      const target = cloudReviews.find((r) => r.id === reviewId);
      const nextLiked = await toggleCloudReviewHelpful(
        firebaseUser.uid,
        reviewId,
        isCurrentlyLiked,
        target?.helpfulCount ?? 1
      );
      setLikedReviewIds((prev) =>
        nextLiked ? Array.from(new Set([...prev, reviewId])) : prev.filter((id) => id !== reviewId)
      );
      return;
    }

    setLikedReviewIds((prev) =>
      isCurrentlyLiked ? prev.filter((id) => id !== reviewId) : [...prev, reviewId]
    );
  };

  const handleAddReview = async (newReview: ReviewStory) => {
    if (firebaseUser && firebaseUser.emailVerified) {
      await createReviewInFirestore(firebaseUser.uid, newReview);
      showToast('Sua história foi publicada na nuvem Aumigo!');
    } else {
      setLocalReviews((prev) => [newReview, ...prev]);
      showToast('Sua história foi publicada! Entre com Google para sincronizar na nuvem.');
    }
  };

  const handleTogglePillar = async (id: PillarId) => {
    const next = {
      ...readinessPillars,
      [id]: !readinessPillars[id],
    };
    setReadinessPillars(next);

    if (firebaseUser && firebaseUser.emailVerified) {
      await updateUserProfileFields(firebaseUser.uid, {
        readinessPillars: {
          p1: next[1],
          p2: next[2],
          p3: next[3],
          p4: next[4],
        },
      });
    }
  };

  const handleToggleTheme = async (targetDark?: boolean) => {
    const nextDark = typeof targetDark === 'boolean' ? targetDark : !isDark;
    setIsDark(nextDark);
    if (firebaseUser && firebaseUser.emailVerified) {
      await updateUserProfileFields(firebaseUser.uid, { isDark: nextDark });
    }
  };

  const handleLoginSuccess = (email?: string) => {
    if (email) {
      setUser((prev) => ({ ...prev, email }));
    }
    navigate('adopt');
  };

  const handleRegisterSuccess = (data: { name: string; email: string; phone: string }) => {
    setUser((prev) => ({
      ...prev,
      name: data.name,
      email: data.email,
      phone: data.phone,
    }));
    showToast(`Perfil local configurado para ${data.name.split(' ')[0]}!`);
    navigate('adopt');
  };

  const isAuthScreen =
    currentRoute === 'splash' || currentRoute === 'login' || currentRoute === 'register';

  const hideBottomBar =
    isAuthScreen ||
    currentRoute === 'pet-detail' ||
    currentRoute === 'proposal-step-1' ||
    currentRoute === 'proposal-step-2' ||
    currentRoute === 'proposal-step-3';

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col transition-colors">
      {!isAuthScreen && (
        <DesktopHeader
          currentRoute={currentRoute}
          onNavigate={(route) => {
            if (route === 'adopt') {
              setShowFavoritesOnly(false);
            }
            navigate(route);
          }}
          favoritesCount={favoriteIds.length}
          onOpenFavorites={() => {
            setShowFavoritesOnly(true);
            setNgoFilter(null);
            navigate('adopt');
          }}
          activeProcessesCount={activeProposals.length}
        />
      )}

      <div className="flex-1">
        {currentRoute === 'splash' && (
          <SplashScreen
            isDark={isDark}
            onSetTheme={(dark) => void handleToggleTheme(dark)}
            onNavigate={navigate}
          />
        )}

        {currentRoute === 'login' && (
          <LoginScreen
            onNavigate={navigate}
            onGoogleSignIn={handleGoogleSignIn}
            onLoginSuccess={handleLoginSuccess}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'register' && (
          <RegisterScreen
            onNavigate={navigate}
            onGoogleSignIn={handleGoogleSignIn}
            onRegisterSuccess={handleRegisterSuccess}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'how-it-works' && <HowItWorksScreen onNavigate={navigate} />}

        {currentRoute === 'adopt' && (
          <AdoptCatalogScreen
            pets={PETS}
            favoriteIds={favoriteIds}
            onToggleFavorite={(petId) => void handleToggleFavorite(petId)}
            onSelectPet={handleSelectPet}
            onNavigate={navigate}
            showFavoritesOnly={showFavoritesOnly}
            onSetShowFavoritesOnly={setShowFavoritesOnly}
            ngoFilter={ngoFilter}
            onClearNgoFilter={() => setNgoFilter(null)}
          />
        )}

        {currentRoute === 'pet-detail' && (
          <PetDetailScreen
            pet={selectedPet}
            isFavorite={favoriteIds.includes(selectedPet.id)}
            onToggleFavorite={(petId) => void handleToggleFavorite(petId)}
            onBack={() => navigate('adopt')}
            onStartAdoption={handleStartAdoption}
            onOpenNgoChat={(ngoName, petName) => setChatContext({ ngoName, petName })}
            onShare={handleSharePet}
          />
        )}

        {currentRoute === 'proposal-step-1' && (
          <ProposalFlowScreen
            step={1}
            pet={selectedPet}
            draft={activeDraft}
            onUpdateDraft={handleUpdateDraft}
            onBack={() => navigate('pet-detail')}
            onNext={() => navigate('proposal-step-2')}
            onGoToStep={(s) =>
              navigate(
                s === 1 ? 'proposal-step-1' : s === 2 ? 'proposal-step-2' : 'proposal-step-3'
              )
            }
            onSaveDraft={() => void handleSaveDraft()}
            onSubmitProposal={() => void handleSubmitProposal()}
            onOpenHelp={() => setChatContext({ ngoName: selectedPet.ngoName, petName: selectedPet.name })}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'proposal-step-2' && (
          <ProposalFlowScreen
            step={2}
            pet={selectedPet}
            draft={activeDraft}
            onUpdateDraft={handleUpdateDraft}
            onBack={() => navigate('proposal-step-1')}
            onNext={() => navigate('proposal-step-3')}
            onGoToStep={(s) =>
              navigate(
                s === 1 ? 'proposal-step-1' : s === 2 ? 'proposal-step-2' : 'proposal-step-3'
              )
            }
            onSaveDraft={() => void handleSaveDraft()}
            onSubmitProposal={() => void handleSubmitProposal()}
            onOpenHelp={() => setChatContext({ ngoName: selectedPet.ngoName, petName: selectedPet.name })}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'proposal-step-3' && (
          <ProposalFlowScreen
            step={3}
            pet={selectedPet}
            draft={activeDraft}
            onUpdateDraft={handleUpdateDraft}
            onBack={() => navigate('proposal-step-2')}
            onNext={() => void handleSubmitProposal()}
            onGoToStep={(s) =>
              navigate(
                s === 1 ? 'proposal-step-1' : s === 2 ? 'proposal-step-2' : 'proposal-step-3'
              )
            }
            onSaveDraft={() => void handleSaveDraft()}
            onSubmitProposal={() => void handleSubmitProposal()}
            onOpenHelp={() => setChatContext({ ngoName: selectedPet.ngoName, petName: selectedPet.name })}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'proposal-success' && (
          <ProposalSuccessScreen
            proposal={activeSuccessProposal}
            userEmail={user.email}
            userPhone={activeSuccessProposal.draft.phone || user.phone}
            onNavigate={navigate}
          />
        )}

        {currentRoute === 'reviews' && (
          <ReviewsScreen
            reviews={combinedReviews}
            ngos={NGOS}
            likedReviewIds={likedReviewIds}
            onToggleHelpful={(id) => void handleToggleHelpful(id)}
            onShareReview={handleShareReview}
            onOpenWriteReview={() => setShowWriteReview(true)}
            onSelectNgo={(ngo) => setSelectedNgo(ngo)}
          />
        )}

        {currentRoute === 'readiness' && (
          <ReadinessQuizScreen
            pillars={readinessPillars}
            onTogglePillar={(id) => void handleTogglePillar(id)}
            onBack={() =>
              navigate(previousRoute === 'readiness' ? 'adopt' : previousRoute)
            }
            onNavigate={navigate}
            onOpenHelp={() => navigate('how-it-works')}
            onOpenNgoChat={() => setChatContext({ ngoName: 'ONG Patinhas de Luz' })}
          />
        )}

        {currentRoute === 'processes' && (
          <ProcessesScreen
            proposals={activeProposals}
            drafts={savedDraftsList}
            pets={PETS}
            readinessCompletedCount={readinessCompletedCount}
            isAuthenticated={isAuthenticated}
            onGoogleSignIn={handleGoogleSignIn}
            onCancelProposal={handleCancelProposal}
            onViewProposalReceipt={(proposalId) => {
              setLatestProposalId(proposalId);
              navigate('proposal-success');
            }}
            onResumeDraft={(petId) => {
              setSelectedPetId(petId);
              navigate('proposal-step-1');
            }}
            onDeleteDraft={(petId) => {
              if (firebaseUser && firebaseUser.emailVerified) {
                void deleteUserDraft(firebaseUser.uid, petId);
              } else {
                setDraftsByPetId((prev) => {
                  const next = { ...prev };
                  delete next[petId];
                  return next;
                });
              }
              showToast('Rascunho descartado.');
            }}
            onOpenNgoChat={(ngoName, petName) => setChatContext({ ngoName, petName })}
            onNavigate={navigate}
          />
        )}

        {currentRoute === 'profile' && (
          <ProfileScreen
            user={user}
            isAuthenticated={isAuthenticated}
            activeProposals={activeProposals}
            favoritesCount={favoriteIds.length}
            userReviewsCount={Math.max(1, combinedReviews.length - 2)}
            ngosCount={NGOS.length}
            onNavigate={navigate}
            onGoogleSignIn={handleGoogleSignIn}
            onSignOut={handleSignOut}
            onOpenEditProfile={() => setShowEditProfile(true)}
            onOpenPreferences={() => setShowPreferences(true)}
            onOpenFavoritesInCatalog={() => {
              setShowFavoritesOnly(true);
              setNgoFilter(null);
              navigate('adopt');
            }}
            onOpenFirstProposalStep={() => {
              setSelectedPetId('mel');
              navigate('proposal-step-1');
            }}
            onShowToast={showToast}
          />
        )}
      </div>

      {!isAuthScreen && (
        <AppFooter
          onNavigate={(route) => {
            if (route === 'adopt') setShowFavoritesOnly(false);
            navigate(route);
          }}
          isDark={isDark}
          onToggleTheme={() => void handleToggleTheme()}
        />
      )}

      {!hideBottomBar && (
        <BottomNavBar
          currentRoute={currentRoute}
          onNavigate={(route) => {
            if (route === 'adopt') setShowFavoritesOnly(false);
            navigate(route);
          }}
          activeProcessesCount={activeProposals.length}
        />
      )}

      {/* Modals */}
      {chatContext && (
        <NgoChatModal
          ngoName={chatContext.ngoName}
          petName={chatContext.petName}
          onClose={() => setChatContext(null)}
        />
      )}

      {selectedNgo && (
        <NgoProfileModal
          ngo={selectedNgo}
          onClose={() => setSelectedNgo(null)}
          onViewNgoPets={(ngoName) => {
            setNgoFilter(ngoName);
            setShowFavoritesOnly(false);
            navigate('adopt');
          }}
        />
      )}

      {showWriteReview && (
        <WriteReviewModal
          userName={user.name}
          avatarUrl={user.avatarUrl}
          onClose={() => setShowWriteReview(false)}
          onSubmit={(rev) => void handleAddReview(rev)}
        />
      )}

      {showEditProfile && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditProfile(false)}
          onSave={(updated) => {
            setUser((prev) => ({ ...prev, ...updated }));
            if (firebaseUser && firebaseUser.emailVerified) {
              void updateUserProfileFields(firebaseUser.uid, updated);
            }
            showToast('Perfil atualizado com sucesso!');
          }}
        />
      )}

      {showPreferences && (
        <PreferencesModal
          isDark={isDark}
          onToggleTheme={() => void handleToggleTheme()}
          onClose={() => setShowPreferences(false)}
        />
      )}

      {/* Non-blocking Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[calc(100%-2rem)] bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-2xl shadow-xl flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined fill-icon text-inverse-primary text-lg shrink-0">
              check_circle
            </span>
            <span className="truncate">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Fechar aviso"
            className="text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      )}
    </div>
  );
}
