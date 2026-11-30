import React from 'react';
import { SmartImage } from '../components/SmartImage';
import { AdoptionProposal, ScreenRoute, UserProfile } from '../types';

interface ProfileScreenProps {
  user: UserProfile;
  isAuthenticated: boolean;
  activeProposals: AdoptionProposal[];
  favoritesCount: number;
  userReviewsCount: number;
  ngosCount: number;
  onNavigate: (route: ScreenRoute) => void;
  onGoogleSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onOpenEditProfile: () => void;
  onOpenPreferences: () => void;
  onOpenFavoritesInCatalog: () => void;
  onOpenFirstProposalStep: () => void;
  onShowToast: (message: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  isAuthenticated,
  activeProposals,
  favoritesCount,
  userReviewsCount,
  ngosCount,
  onNavigate,
  onGoogleSignIn,
  onSignOut,
  onOpenEditProfile,
  onOpenPreferences,
  onOpenFavoritesInCatalog,
  onOpenFirstProposalStep,
  onShowToast,
}) => {
  const highlightedProposal = activeProposals[0];

  return (
    <main className="max-w-4xl mx-auto px-4 md:px-6 pt-5 pb-16 space-y-6">
      {/* Sub-header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">pets</span>
          <h1 className="text-2xl font-extrabold text-on-surface tracking-tight">Meu Perfil</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onShowToast(
                highlightedProposal
                  ? `Você tem 1 atualização no processo ${highlightedProposal.protocol}.`
                  : 'Nenhuma notificação pendente no momento.'
              )
            }
            aria-label="Notificações"
            className="relative w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-lowest border border-outline-variant/40 text-on-surface hover:bg-surface-container transition-all active:scale-95 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            {highlightedProposal && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary ring-2 ring-surface-container-lowest" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenPreferences}
            aria-label="Configurações"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-lowest border border-outline-variant/40 text-on-surface hover:bg-surface-container transition-all active:scale-95 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">settings</span>
          </button>
        </div>
      </div>

      {!isAuthenticated && (
        <section className="bg-primary-fixed/40 border border-primary/25 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">cloud_sync</span>
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface">
                Entre com Google para salvar na nuvem
              </p>
              <p className="text-xs text-on-surface-variant">
                Sincronize favoritos, propostas de adoção e rascunhos entre dispositivos.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void onGoogleSignIn()}
            className="h-10 px-5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            Entrar com Google
          </button>
        </section>
      )}

      {/* Main Profile + Bento Stats */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        <section className="md:col-span-7 bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-xs relative overflow-hidden flex flex-col items-center text-center justify-center">
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 w-36 h-36 bg-primary-fixed/30 rounded-full blur-2xl pointer-events-none"
          />
          <div className="relative mb-3 z-10">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary to-primary-fixed">
              <SmartImage
                src={user.avatarUrl}
                alt={user.name}
                className="w-full h-full object-cover rounded-full border-2 border-surface-container-lowest shadow-sm"
                fallbackLabel={user.name}
              />
            </div>
            {user.verified && (
              <div
                title="Identidade Verificada"
                className="absolute bottom-0 right-1 bg-primary text-on-primary p-1 rounded-full border-2 border-surface-container-lowest shadow-sm flex items-center justify-center"
              >
                <span className="material-symbols-outlined fill-icon text-sm">verified</span>
              </div>
            )}
          </div>

          <h2 className="text-xl font-extrabold text-on-surface z-10">{user.name}</h2>
          {user.verified && (
            <div className="inline-flex items-center gap-1 bg-primary-fixed/60 px-2.5 py-0.5 rounded-full text-primary font-bold text-[11px] mt-1 z-10">
              <span className="material-symbols-outlined fill-icon text-xs">check_circle</span>
              <span>Perfil Verificado</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 mt-3 text-xs text-outline z-10">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-base text-primary">location_on</span>
              <span>
                {user.neighborhood}, {user.city.split(',')[0]}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-base">calendar_today</span>
              <span>{user.memberSince}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenEditProfile}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-outline-variant/70 bg-background text-on-surface text-xs font-bold hover:border-primary hover:text-primary transition-all active:scale-95 shadow-xs z-10 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">edit</span>
            <span>Editar Perfil</span>
          </button>
        </section>

        {/* Bento Impact Stats + Active Process Highlight */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <section className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('processes')}
              className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col items-center text-center hover:border-primary transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-primary-fixed/60 flex items-center justify-center mb-1.5 text-primary">
                <span className="material-symbols-outlined text-lg">hourglass_top</span>
              </div>
              <span className="text-xl font-extrabold text-primary tabular-nums">
                {activeProposals.length}
              </span>
              <span className="text-[11px] leading-tight font-medium text-on-surface-variant mt-0.5">
                Adoção Ativa
              </span>
            </button>

            <div className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-full bg-secondary-fixed/60 flex items-center justify-center mb-1.5 text-secondary">
                <span className="material-symbols-outlined fill-icon text-lg">favorite</span>
              </div>
              <span className="text-xl font-extrabold text-secondary tabular-nums">
                {user.adoptedPets.length}
              </span>
              <span className="text-[11px] leading-tight font-medium text-on-surface-variant mt-0.5">
                Pets no Lar
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col items-center text-center hover:border-primary transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-tertiary-fixed/70 flex items-center justify-center mb-1.5 text-tertiary">
                <span className="material-symbols-outlined fill-icon text-lg">star</span>
              </div>
              <span className="text-xl font-extrabold text-tertiary tabular-nums">
                {userReviewsCount}
              </span>
              <span className="text-[11px] leading-tight font-medium text-on-surface-variant mt-0.5">
                História Real
              </span>
            </button>
          </section>

          {/* Highlighted Active Process Card */}
          {highlightedProposal && (
            <section className="flex-1 bg-surface-container-lowest rounded-3xl p-4 border-2 border-primary/25 shadow-xs flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-primary-fixed/60 text-primary px-3 py-1 rounded-full text-[11px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>{highlightedProposal.statusLabel}</span>
                </span>
                <span className="text-[11px] font-mono text-outline font-semibold tabular-nums">
                  {highlightedProposal.protocol}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-outline-variant/30 bg-surface-container">
                  <SmartImage
                    src={highlightedProposal.petImage}
                    alt={highlightedProposal.petName}
                    className="w-full h-full object-cover"
                    fallbackLabel={highlightedProposal.petName}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-on-surface truncate">
                    Adoção da {highlightedProposal.petName}
                  </h3>
                  <p className="text-xs text-outline truncate">{highlightedProposal.ngoName}</p>
                  <p className="text-[11px] text-on-surface-variant mt-1 tabular-nums">
                    <strong className="text-primary">
                      Passo {highlightedProposal.currentStep} de 4:
                    </strong>{' '}
                    {highlightedProposal.stepSubtitle}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5 text-[11px] font-semibold text-on-surface-variant">
                  <span>Progresso da Validação</span>
                  <span className="text-primary font-bold tabular-nums">
                    {highlightedProposal.progressPercent}%
                  </span>
                </div>
                <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full"
                    style={{ width: `${highlightedProposal.progressPercent}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('processes')}
                className="w-full bg-primary hover:bg-primary-container text-on-primary rounded-full py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Ver Detalhes do Processo</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </section>
          )}
        </div>
      </div>

      {/* Família Multiespécie */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-xl">family_restroom</span>
            <h3 className="text-lg font-bold text-on-surface">Família Multiespécie</h3>
          </div>
          <span className="text-xs text-primary font-bold tabular-nums">
            {user.adoptedPets.length} protegidos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {user.adoptedPets.map((pet) => (
            <div
              key={pet.id}
              className="bg-surface-container-lowest rounded-3xl p-4 border border-outline-variant/40 shadow-xs flex items-center gap-4"
            >
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                <SmartImage
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  fallbackLabel={pet.name}
                />
                <span className="absolute top-1.5 left-1.5 bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  Adotado
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-on-surface truncate">{pet.name}</h4>
                  <span className="material-symbols-outlined text-outline text-lg">
                    {pet.sex === 'male' ? 'male' : 'female'}
                  </span>
                </div>
                <p className="text-xs text-outline mt-0.5">{pet.breedAndAge}</p>
                <div className="mt-2.5 flex items-center gap-1.5 text-xs text-primary font-semibold">
                  <span className="material-symbols-outlined text-sm">volunteer_activism</span>
                  <span>{pet.since}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preferências & Gestão */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-on-surface flex items-center gap-1.5">
          <span className="material-symbols-outlined text-outline text-xl">manage_accounts</span>
          <span>Preferências &amp; Gestão</span>
        </h3>

        <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 overflow-hidden shadow-xs divide-y divide-outline-variant/25">
          <button
            type="button"
            onClick={onOpenFirstProposalStep}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed/50 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">description</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                    Questionário de Adoção
                  </span>
                  <span className="bg-primary-fixed/60 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">
                    100% OK
                  </span>
                </div>
                <p className="text-xs text-outline">Moradia, rotina e dinâmica familiar</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline-variant text-xl group-hover:translate-x-0.5 group-hover:text-primary transition-all">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenFavoritesInCatalog}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed/60 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined fill-icon text-xl">favorite</span>
              </div>
              <div>
                <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors block">
                  Pets Favoritos &amp; Salvos
                </span>
                <p className="text-xs text-outline tabular-nums">
                  {favoritesCount} {favoritesCount === 1 ? 'pet aguardando' : 'pets aguardando'} sua
                  visita
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline-variant text-xl group-hover:translate-x-0.5 group-hover:text-primary transition-all">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed/60 text-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">domain</span>
              </div>
              <div>
                <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors block">
                  ONGs Parceiras
                </span>
                <p className="text-xs text-outline tabular-nums">
                  {ngosCount} abrigos verificados na sua região
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline-variant text-xl group-hover:translate-x-0.5 group-hover:text-primary transition-all">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPreferences}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">tune</span>
              </div>
              <div>
                <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors block">
                  Privacidade &amp; Notificações
                </span>
                <p className="text-xs text-outline">Aparência Claro/Escuro e alertas</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline-variant text-xl group-hover:translate-x-0.5 group-hover:text-primary transition-all">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('how-it-works')}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">help_center</span>
              </div>
              <div>
                <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors block">
                  Central de Ajuda &amp; Guia
                </span>
                <p className="text-xs text-outline">Dúvidas sobre o processo e adaptação</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline-variant text-xl group-hover:translate-x-0.5 group-hover:text-primary transition-all">
              chevron_right
            </span>
          </button>
        </div>

        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => void onSignOut()}
            className="inline-flex items-center gap-1.5 text-secondary hover:text-on-secondary-fixed-variant text-xs font-bold py-2.5 px-5 rounded-full hover:bg-secondary-fixed/30 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">logout</span>
            <span>{isAuthenticated ? 'Sair da conta Google' : 'Sair da conta'}</span>
          </button>
        </div>
      </section>
    </main>
  );
};
