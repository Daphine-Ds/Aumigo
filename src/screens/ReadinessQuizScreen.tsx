import React from 'react';
import { SmartImage } from '../components/SmartImage';
import { READINESS_HERO_IMAGE } from '../data/mockData';
import { ScreenRoute } from '../types';

export type PillarId = 1 | 2 | 3 | 4;

interface ReadinessQuizScreenProps {
  pillars: Record<PillarId, boolean>;
  onTogglePillar: (id: PillarId) => void;
  onBack: () => void;
  onNavigate: (route: ScreenRoute) => void;
  onOpenHelp: () => void;
  onOpenNgoChat: () => void;
}

const PILLARS: {
  id: PillarId;
  label: string;
  title: string;
  icon: string;
  description: string;
  items: { icon: string; text: string }[];
}[] = [
  {
    id: 1,
    label: 'Pilar 1',
    title: 'Espaço & Segurança',
    icon: 'fence',
    description:
      'O ambiente físico precisa estar protegido e seguro contra acidentes e fugas comuns.',
    items: [
      {
        icon: 'verified_user',
        text: 'Janelas e sacadas com rede de proteção instalada (obrigatório para gatos).',
      },
      {
        icon: 'door_front',
        text: 'Portões, muros e cercas sem rotas de fuga ou vãos baixos para cães.',
      },
      {
        icon: 'bed',
        text: 'Local térmico, protegido do sol e chuva, com caminha confortável para repouso.',
      },
    ],
  },
  {
    id: 2,
    label: 'Pilar 2',
    title: 'Saúde & Planejamento',
    icon: 'health_and_safety',
    description:
      'Cuidar de um animal envolve custos contínuos e reservas para incidentes de saúde.',
    items: [
      {
        icon: 'nutrition',
        text: 'Orçamento regular para ração de qualidade super premium/premium balanceada.',
      },
      {
        icon: 'vaccines',
        text: 'Vacinas anuais (V10/V8, Antirrábica, Quádrupla felina) e vermífugos/antipulgas.',
      },
      {
        icon: 'savings',
        text: 'Reserva de emergência ou plano de saúde veterinário para imprevistos clínicos.',
      },
    ],
  },
  {
    id: 3,
    label: 'Pilar 3',
    title: 'Consenso Familiar',
    icon: 'diversity_1',
    description:
      'A harmonia na convivência depende da aceitação consciente de todos que dividem a casa.',
    items: [
      {
        icon: 'groups',
        text: 'Todos os moradores da casa estão totalmente alinhados e de acordo com a adoção.',
      },
      {
        icon: 'cleaning_services',
        text: 'Divisão clara de tarefas diárias: passeios higiênicos, caixa de areia e carinho.',
      },
      {
        icon: 'sentiment_satisfied',
        text: 'Paciência com a fase de adaptação, pelos no sofá e eventuais travessuras.',
      },
    ],
  },
  {
    id: 4,
    label: 'Pilar 4',
    title: 'Compromisso Duradouro',
    icon: 'favorite',
    description:
      'Cães e gatos vivem entre 12 e 20 anos. O pet é um membro pleno da sua família.',
    items: [
      {
        icon: 'event_repeat',
        text: 'Planejamento de longo prazo: suporte em mudanças de casa, cidade ou trabalho.',
      },
      {
        icon: 'luggage',
        text: 'Soluções pensadas para períodos de férias, viagens e momentos de ausência.',
      },
      {
        icon: 'family_restroom',
        text: 'O pet permanecerá com você diante de filhos, casamentos e novas fases da vida.',
      },
    ],
  },
];

export const ReadinessQuizScreen: React.FC<ReadinessQuizScreenProps> = ({
  pillars,
  onTogglePillar,
  onBack,
  onNavigate,
  onOpenHelp,
  onOpenNgoChat,
}) => {
  const confirmedCount = Object.values(pillars).filter(Boolean).length;
  const percentage = (confirmedCount / 4) * 100;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Sticky Sub-Header */}
      <header className="sticky top-0 md:top-[65px] z-30 bg-surface-container-lowest/90 backdrop-blur-md shadow-xs border-b border-outline-variant/30">
        <div className="flex justify-between items-center w-full px-4 py-3 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-primary tracking-tight">Você está pronto?</h1>
          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="Ajuda e Suporte"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>
      </header>

      <main className="w-full max-w-3xl mx-auto px-4 pt-5 flex flex-col gap-6">
        {/* Hero Image & Welcome */}
        <section className="rounded-3xl overflow-hidden shadow-xs border border-outline-variant/40 bg-surface-container-lowest">
          <div className="w-full h-56 sm:h-64 overflow-hidden relative bg-surface-container">
            <SmartImage
              src={READINESS_HERO_IMAGE}
              alt="Família feliz reunida na sala com cachorro e gato adotados"
              className="w-full h-full object-cover object-center"
              fallbackLabel="Prontidão para Adotar"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md text-primary text-xs font-bold shadow-xs">
                <span className="material-symbols-outlined fill-icon text-sm text-primary">
                  volunteer_activism
                </span>
                <span>Adote Amor</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md text-on-surface-variant text-xs font-semibold shadow-xs">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>4 min de reflexão</span>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold">
              Autoavaliação de Prontidão
            </span>
            <h2 className="text-2xl font-extrabold text-on-surface leading-tight">
              Você está pronto para receber um novo amigo?
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Adotar é um compromisso de amor e responsabilidade para a vida toda. Responda a este
              checklist interativo antes de enviar sua proposta.
            </p>
          </div>
        </section>

        {/* Progress Card */}
        <section className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-lg">checklist</span>
              </div>
              <span className="text-base font-bold text-on-surface">Progresso do Checklist</span>
            </div>
            <span className="text-sm text-primary font-bold tabular-nums">
              {confirmedCount} de 4 critérios confirmados
            </span>
          </div>

          <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden p-0.5">
            <div
              className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-xs text-outline mt-2.5 text-right">
            {confirmedCount === 4
              ? 'Tudo pronto para dar o próximo passo!'
              : confirmedCount > 0
              ? `Faltam ${4 - confirmedCount} pontos para concluir a reflexão`
              : 'Marque os critérios atendidos no seu lar'}
          </p>
        </section>

        {/* Checklist Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PILLARS.map((pillar) => {
            const isChecked = pillars[pillar.id];
            return (
              <div
                key={pillar.id}
                onClick={() => onTogglePillar(pillar.id)}
                className={`rounded-3xl p-5 shadow-xs transition-all duration-200 cursor-pointer border ${
                  isChecked
                    ? 'bg-primary-fixed/15 border-primary ring-2 ring-primary/20'
                    : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-outline uppercase tracking-wider block">
                        {pillar.label}
                      </span>
                      <h3 className="text-base font-bold text-on-surface">{pillar.title}</h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`Confirmar ${pillar.label}: ${pillar.title}`}
                    aria-pressed={isChecked}
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePillar(pillar.id);
                    }}
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center active:scale-95 transition-all shrink-0 cursor-pointer ${
                      isChecked
                        ? 'bg-primary border-primary text-on-primary'
                        : 'bg-surface-container-lowest border-outline-variant text-outline-variant hover:border-primary'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-xl ${
                        isChecked ? 'fill-icon' : ''
                      }`}
                    >
                      check
                    </span>
                  </button>
                </div>

                <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">
                  {pillar.description}
                </p>

                <ul className="mt-3.5 space-y-2 border-t border-outline-variant/20 pt-3 text-xs text-on-surface">
                  {pillar.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-base mt-0.5 shrink-0">
                        {item.icon}
                      </span>
                      <span className="leading-relaxed">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Vet Tip */}
        <section className="bg-primary-fixed/30 border border-primary/20 rounded-3xl p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-xl">lightbulb</span>
          </div>
          <div>
            <h4 className="text-base font-bold text-primary mb-1">Dica da Equipe Veterinária</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              &ldquo;Ter dúvidas é absolutamente normal! O mais importante é a disposição para
              aprender, ter paciência na adaptação e amar incondicionalmente.&rdquo;
            </p>
          </div>
        </section>

        {/* Dynamic Status Card */}
        <section
          className={`rounded-3xl p-6 text-center transition-all duration-300 border ${
            confirmedCount === 4
              ? 'bg-primary-fixed border-primary/40'
              : 'bg-surface-container border-outline-variant/40'
          }`}
        >
          <div
            className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-2.5 ${
              confirmedCount === 4
                ? 'bg-primary text-on-primary'
                : confirmedCount > 0
                ? 'bg-surface-container-high text-primary'
                : 'bg-surface-container-high text-on-surface-variant'
            }`}
          >
            <span
              className={`material-symbols-outlined text-2xl ${
                confirmedCount === 4 ? 'fill-icon' : ''
              }`}
            >
              {confirmedCount === 4
                ? 'verified'
                : confirmedCount > 0
                ? 'timelapse'
                : 'pending'}
            </span>
          </div>

          <h4
            className={`text-lg font-bold ${
              confirmedCount === 4 ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {confirmedCount === 4
              ? 'Status: Seu lar está 100% preparado!'
              : confirmedCount > 0
              ? `${confirmedCount} de 4 critérios validados`
              : 'Autoavaliação em andamento'}
          </h4>

          <p
            className={`text-sm mt-1 max-w-md mx-auto ${
              confirmedCount === 4
                ? 'text-on-primary-fixed-variant font-medium'
                : 'text-on-surface-variant'
            }`}
          >
            {confirmedCount === 4
              ? 'Parabéns pela dedicação e amor! Você já pode conhecer nossos amiguinhos aguardando um lar.'
              : confirmedCount > 0
              ? 'Continue marcando os compromissos para liberar sua recomendação.'
              : 'Complete os 4 pilares acima clicando nos círculos de confirmação.'}
          </p>
        </section>

        {/* CTAs */}
        <section className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('adopt')}
            className={`flex-1 h-14 rounded-full bg-primary hover:bg-primary-container text-on-primary font-bold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all cursor-pointer ${
              confirmedCount === 4 ? 'opacity-100 shadow-md' : 'opacity-90'
            }`}
          >
            <span>Estou pronto! Ver animais para adotar</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>

          <button
            type="button"
            onClick={onOpenNgoChat}
            className="h-14 px-6 rounded-full border border-outline-variant/80 bg-surface-container-lowest text-on-surface font-semibold text-sm flex items-center justify-center gap-2 hover:border-primary hover:text-primary active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">chat</span>
            <span>Tirar dúvidas com uma ONG</span>
          </button>
        </section>

        <p className="text-center text-xs text-outline px-4 pb-2">
          Ao prosseguir, você concorda com os termos de guarda responsável e entrevista de
          acolhimento Aumigo.
        </p>
      </main>
    </div>
  );
};
