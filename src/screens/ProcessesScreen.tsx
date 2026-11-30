import React, { useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { AdoptionDraft, AdoptionProposal, Pet, ScreenRoute } from '../types';

interface ProcessesScreenProps {
  proposals: AdoptionProposal[];
  drafts: AdoptionDraft[];
  pets: Pet[];
  readinessCompletedCount: number;
  isAuthenticated: boolean;
  onGoogleSignIn: () => Promise<void>;
  onCancelProposal: (proposalId: string) => Promise<void>;
  onViewProposalReceipt: (proposalId: string) => void;
  onResumeDraft: (petId: string) => void;
  onDeleteDraft: (petId: string) => void;
  onOpenNgoChat: (ngoName: string, petName: string) => void;
  onNavigate: (route: ScreenRoute) => void;
}

export const ProcessesScreen: React.FC<ProcessesScreenProps> = ({
  proposals,
  drafts,
  pets,
  readinessCompletedCount,
  isAuthenticated,
  onGoogleSignIn,
  onCancelProposal,
  onViewProposalReceipt,
  onResumeDraft,
  onDeleteDraft,
  onOpenNgoChat,
  onNavigate,
}) => {
  const [expandedProposalId, setExpandedProposalId] = useState<string | null>(
    proposals[0]?.id ?? null
  );

  const timelineSteps = [
    { step: 1, title: 'Proposta recebida pela ONG', desc: 'Dados e questionário enviados' },
    { step: 2, title: 'Análise de perfil e lar', desc: 'Avaliação de rotina e segurança (até 48h)' },
    { step: 3, title: 'Entrevista por WhatsApp', desc: 'Bate-papo acolhedor e tour pelo espaço' },
    { step: 4, title: 'Encontro e Termo Oficial', desc: 'Visita presencial e boas-vindas ao pet' },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 md:px-6 pt-5 pb-16 space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
            Meus Processos
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Acompanhe propostas enviadas, rascunhos salvos e próximas entrevistas
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('adopt')}
          className="h-11 px-5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-lg">pets</span>
          <span>Explorar catálogo</span>
        </button>
      </header>

      {!isAuthenticated && (
        <section className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-2xl">cloud_off</span>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              Conecte sua conta Google para acompanhar seus protocolos na nuvem em tempo real.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void onGoogleSignIn()}
            className="h-10 px-4 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Entrar com Google
          </button>
        </section>
      )}

      {/* Readiness Banner */}
      <section className="bg-gradient-to-r from-primary-fixed/45 via-surface-container-lowest to-surface-container-low rounded-3xl p-5 border border-outline-variant/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined fill-icon text-2xl">checklist_rtl</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-on-surface">
                Autoavaliação de Prontidão
              </h2>
              <span className="text-xs font-bold text-primary tabular-nums">
                ({readinessCompletedCount}/4 pilares)
              </span>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
              {readinessCompletedCount === 4
                ? 'Checklist completo! Seu lar está validado para entrevistas.'
                : 'Complete os 4 pilares de prontidão para agilizar a aprovação pelas ONGs.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('readiness')}
          className="px-4 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/60 hover:border-primary text-primary text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{readinessCompletedCount === 4 ? 'Revisar Checklist' : 'Completar Teste'}</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
      </section>

      {/* Submitted Proposals */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">assignment_turned_in</span>
            <span>Solicitações em Andamento</span>
          </h2>
          <span className="text-xs font-semibold text-outline tabular-nums">
            {proposals.length} {proposals.length === 1 ? 'processo ativo' : 'processos ativos'}
          </span>
        </div>

        {proposals.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-8 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary-fixed/50 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">assignment</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Nenhuma proposta enviada ainda</h3>
            <p className="text-sm text-on-surface-variant max-w-md mx-auto">
              Escolha um aumigo no catálogo para iniciar sua jornada de adoção responsável.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('adopt')}
              className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold cursor-pointer"
            >
              Ver pets disponíveis
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {proposals.map((prop) => {
              const isExpanded = expandedProposalId === prop.id;
              return (
                <article
                  key={prop.id}
                  className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 p-5 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/60 text-primary text-xs font-bold">
                      <span className="material-symbols-outlined text-sm">hourglass_top</span>
                      <span>{prop.statusLabel}</span>
                    </span>
                    <span className="text-xs font-mono text-outline font-semibold tabular-nums">
                      {prop.protocol} · {prop.submittedAt}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-outline-variant/30 bg-surface-container">
                      <SmartImage
                        src={prop.petImage}
                        alt={prop.petName}
                        className="w-full h-full object-cover"
                        fallbackLabel={prop.petName}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-on-surface">
                        Adoção de {prop.petName}
                      </h3>
                      <p className="text-sm text-on-surface-variant">{prop.ngoName}</p>
                      <p className="text-xs text-outline mt-0.5">{prop.petMeta}</p>
                      <div className="mt-2 flex items-center gap-2 text-xs">
                        <span className="font-bold text-primary tabular-nums">
                          Passo {prop.currentStep} de 4:
                        </span>
                        <span className="text-on-surface-variant">{prop.stepSubtitle}</span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onViewProposalReceipt(prop.id)}
                        className="h-10 px-4 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">receipt_long</span>
                        <span>Comprovante</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenNgoChat(prop.ngoName, prop.petName)}
                        className="h-10 px-4 rounded-full border border-outline-variant/70 hover:border-primary text-on-surface hover:text-primary text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">chat</span>
                        <span>Falar com ONG</span>
                      </button>
                    </div>
                  </div>

                  {/* Progress Track */}
                  <div className="pt-3 border-t border-outline-variant/20 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant">
                      <span>Progresso da Validação</span>
                      <span className="text-primary font-bold tabular-nums">
                        {prop.progressPercent}%
                      </span>
                    </div>
                    <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-primary h-full rounded-full transition-all duration-500"
                        style={{ width: `${prop.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Expandable Timeline Toggle */}
                  <div>
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setExpandedProposalId(isExpanded ? null : prop.id)}
                        className="text-xs font-bold text-primary flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <span>{isExpanded ? 'Ocultar etapas detalhadas' : 'Ver etapas do processo'}</span>
                        <span
                          className={`material-symbols-outlined text-base transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        >
                          expand_more
                        </span>
                      </button>

                      {prop.statusLabel !== 'Cancelada' && prop.statusLabel !== 'Aprovada' && (
                        <button
                          type="button"
                          onClick={() => void onCancelProposal(prop.id)}
                          className="text-xs font-semibold text-secondary hover:underline cursor-pointer"
                        >
                          Cancelar solicitação
                        </button>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-outline-variant/20">
                        {timelineSteps.map((st) => {
                          const done = st.step < prop.currentStep;
                          const active = st.step === prop.currentStep;
                          return (
                            <div
                              key={st.step}
                              className={`p-3 rounded-2xl border ${
                                done
                                  ? 'bg-primary-fixed/30 border-primary/30'
                                  : active
                                  ? 'bg-tertiary-fixed/40 border-tertiary/40'
                                  : 'bg-surface-container-low border-outline-variant/20 opacity-75'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center ${
                                    done
                                      ? 'bg-primary text-on-primary'
                                      : active
                                      ? 'bg-tertiary text-on-tertiary'
                                      : 'bg-surface-container-high text-outline'
                                  }`}
                                >
                                  {done ? '✓' : st.step}
                                </span>
                                <span className="text-xs font-bold text-on-surface">{st.title}</span>
                              </div>
                              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                                {st.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved Drafts */}
      {drafts.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary">edit_document</span>
            <span>Rascunhos Salvos</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {drafts.map((draft) => {
              const pet = pets.find((p) => p.id === draft.petId);
              if (!pet) return null;
              return (
                <div
                  key={draft.petId}
                  className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-4 flex items-center gap-3.5 shadow-xs"
                >
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                    <SmartImage
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-full object-cover"
                      fallbackLabel={pet.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-on-surface truncate">
                      Proposta para {pet.name}
                    </p>
                    <p className="text-xs text-outline truncate">{pet.ngoName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => onResumeDraft(pet.id)}
                        className="px-3.5 py-1.5 rounded-full bg-primary text-on-primary text-xs font-bold cursor-pointer"
                      >
                        Continuar
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteDraft(pet.id)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold text-secondary hover:bg-secondary-fixed/40 cursor-pointer"
                      >
                        Descartar
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
};
