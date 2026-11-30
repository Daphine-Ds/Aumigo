import React from 'react';
import {
  ALONE_TIME_LABELS,
  HOUSEHOLD_LABELS,
  HOUSING_LABELS,
  OTHER_PETS_LABELS,
  WALK_ROUTINE_LABELS,
} from '../data/mockData';
import { AdoptionDraft, AdoptionProposal, Pet, ScreenRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface ProposalFlowProps {
  step: 1 | 2 | 3;
  pet: Pet;
  draft: AdoptionDraft;
  onUpdateDraft: (patch: Partial<AdoptionDraft>) => void;
  onBack: () => void;
  onNext: () => void;
  onGoToStep: (step: 1 | 2 | 3) => void;
  onSaveDraft: () => void;
  onSubmitProposal: () => void;
  onOpenHelp: () => void;
  onShowToast: (message: string) => void;
}

export const ProposalFlowScreen: React.FC<ProposalFlowProps> = ({
  step,
  pet,
  draft,
  onUpdateDraft,
  onBack,
  onNext,
  onGoToStep,
  onSaveDraft,
  onSubmitProposal,
  onOpenHelp,
  onShowToast,
}) => {
  const progressPercent = step === 1 ? '33%' : step === 2 ? '66%' : '100%';

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.fullName.trim() || !draft.phone.trim() || !draft.neighborhood.trim() || !draft.city.trim()) {
      onShowToast('Preencha seus dados de contato e localização.');
      return;
    }
    onNext();
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.termsAccepted) {
      onShowToast('Por favor, concorde com o Termo de Adoção Responsável antes de enviar.');
      return;
    }
    onSubmitProposal();
  };

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Sub-header */}
      <header className="sticky top-0 md:top-[65px] z-30 bg-surface-container-lowest/90 backdrop-blur-md shadow-xs border-b border-outline-variant/30">
        <div className="flex justify-between items-center w-full px-4 py-3 max-w-2xl mx-auto">
          <button
            type="button"
            onClick={onBack}
            aria-label="Voltar"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <div className="text-center">
            <h1 className="text-lg font-bold text-primary leading-tight">Proposta de Adoção</h1>
            <p className="text-[11px] text-outline tracking-wider uppercase font-semibold">
              Fluxo Seguro Aumigo
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="Ajuda e Suporte"
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">help_outline</span>
          </button>
        </div>
      </header>

      <main className="w-full max-w-2xl mx-auto px-4 pt-5 space-y-5">
        {/* Pet Summary Mini-Card */}
        <section className="bg-surface-container-lowest rounded-3xl p-3.5 border border-outline-variant/40 shadow-xs flex items-center gap-3.5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
            <SmartImage
              src={pet.image}
              alt={pet.name}
              className="w-full h-full object-cover"
              fallbackLabel={pet.name}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <h2 className="text-lg font-bold text-on-surface truncate">{pet.name}</h2>
                <span className="material-symbols-outlined fill-icon text-secondary text-base">
                  favorite
                </span>
              </div>
              <span className="text-xs font-bold text-primary">Disponível</span>
            </div>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">
              {pet.sex} · {pet.ageLabel} · Porte {pet.size}
            </p>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-outline">
              <span className="material-symbols-outlined fill-icon text-sm text-primary">
                verified
              </span>
              <span className="truncate">
                {pet.ngoName} · {pet.location}
              </span>
            </div>
          </div>
        </section>

        {/* Step Progress Indicator */}
        <section className="bg-surface-container-lowest rounded-3xl p-4 border border-outline-variant/30 shadow-xs space-y-3">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">
                {step === 1 ? 'domain' : step === 2 ? 'schedule' : 'gavel'}
              </span>
              <span>
                {step === 1
                  ? 'Passo 1 de 3: Seu Perfil e Moradia'
                  : step === 2
                  ? 'Passo 2 de 3: Rotina & Cuidados'
                  : 'Passo 3 de 3: Termo & Envio'}
              </span>
            </span>
            <span className="text-outline font-bold tabular-nums">{progressPercent} concluído</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="h-2 rounded-full bg-primary" />
            <div
              className={`h-2 rounded-full transition-colors ${
                step >= 2 ? 'bg-primary' : 'bg-surface-container-highest'
              }`}
            />
            <div
              className={`h-2 rounded-full transition-colors ${
                step === 3 ? 'bg-primary' : 'bg-surface-container-highest'
              }`}
            />
          </div>

          <div className="grid grid-cols-3 text-center text-[11px] pt-0.5">
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className={`cursor-pointer ${
                step === 1 ? 'text-primary font-bold' : 'text-on-surface-variant font-semibold'
              }`}
            >
              1. Perfil &amp; Lar
            </button>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className={`cursor-pointer ${
                step === 2 ? 'text-primary font-bold' : 'text-on-surface-variant font-semibold'
              }`}
            >
              2. Rotina &amp; Cuidados
            </button>
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className={`cursor-pointer ${
                step === 3 ? 'text-primary font-bold' : 'text-outline font-medium'
              }`}
            >
              3. Termo &amp; Envio
            </button>
          </div>
        </section>

        {/* STEP 1 */}
        {step === 1 && (
          <form onSubmit={handleStep1Submit} className="space-y-5">
            <section className="bg-surface-container-low rounded-2xl p-3.5 border border-outline-variant/30 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-on-primary-fixed-variant mt-0.5">
                <span className="material-symbols-outlined fill-icon text-lg">pets</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface font-semibold">Fique tranquilo(a)!</strong> Nosso
                objetivo não é reprovar, mas garantir que {pet.name} encontre a família ideal e
                segura para suas necessidades!
              </p>
            </section>

            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-4">
              <legend className="text-lg font-bold text-on-surface flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-xl">contact_page</span>
                <span>Informações de Contato</span>
              </legend>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-on-surface" htmlFor="prop-name">
                  Nome Completo
                </label>
                <div className="relative">
                  <input
                    id="prop-name"
                    type="text"
                    required
                    value={draft.fullName}
                    onChange={(e) => onUpdateDraft({ fullName: e.target.value })}
                    className="w-full h-[50px] px-4 rounded-2xl bg-surface border border-outline-variant text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                  {draft.fullName.trim().length > 2 && (
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary text-xl">
                      check_circle
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-on-surface" htmlFor="prop-phone">
                  WhatsApp com DDD
                </label>
                <div className="relative">
                  <input
                    id="prop-phone"
                    type="tel"
                    required
                    value={draft.phone}
                    onChange={(e) => onUpdateDraft({ phone: e.target.value })}
                    placeholder="(11) 98765-4321"
                    className="w-full h-[50px] px-4 rounded-2xl bg-surface border border-outline-variant text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline text-xl">
                    chat
                  </span>
                </div>
                <p className="text-xs text-outline">
                  A ONG entrará em contato preferencialmente por mensagem.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface" htmlFor="prop-bairro">
                    Bairro
                  </label>
                  <input
                    id="prop-bairro"
                    type="text"
                    required
                    value={draft.neighborhood}
                    onChange={(e) => onUpdateDraft({ neighborhood: e.target.value })}
                    className="w-full h-[50px] px-4 rounded-2xl bg-surface border border-outline-variant text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface" htmlFor="prop-cidade">
                    Cidade / UF
                  </label>
                  <input
                    id="prop-cidade"
                    type="text"
                    required
                    value={draft.city}
                    onChange={(e) => onUpdateDraft({ city: e.target.value })}
                    className="w-full h-[50px] px-4 rounded-2xl bg-surface border border-outline-variant text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
              </div>
            </fieldset>

            {/* Housing Type */}
            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <div>
                <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">home</span>
                  <span>Tipo de Moradia</span>
                </legend>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Selecione o espaço onde {pet.name} vai viver com você:
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {(
                  [
                    {
                      value: 'casa_quintal',
                      title: 'Casa com quintal seguro / murado',
                      sub: 'Sem rotas de fuga ou portões vazados',
                      icon: 'fence',
                    },
                    {
                      value: 'apartamento_telas',
                      title: 'Apartamento com telas de proteção',
                      sub: 'Janelas e sacadas já protegidas',
                      icon: 'apartment',
                    },
                    {
                      value: 'casa_aberta',
                      title: 'Casa sem quintal fechado',
                      sub: 'Passeios diários com guia',
                      icon: 'cottage',
                    },
                    {
                      value: 'outro',
                      title: 'Outro tipo de acomodação',
                      sub: 'Sítio, chácara ou lar temporário',
                      icon: 'more_horiz',
                    },
                  ] as const
                ).map((option) => {
                  const selected = draft.housingType === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-center p-3.5 rounded-2xl cursor-pointer transition-all ${
                        selected
                          ? 'border-2 border-primary bg-primary-fixed/20'
                          : 'border border-outline-variant/60 bg-surface hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="moradia"
                        checked={selected}
                        onChange={() => onUpdateDraft({ housingType: option.value })}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 shrink-0 ${
                          selected ? 'border-primary bg-primary' : 'border-outline'
                        }`}
                      >
                        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-semibold text-on-surface block">
                          {option.title}
                        </span>
                        <span className="text-xs text-outline">{option.sub}</span>
                      </div>
                      <span
                        className={`material-symbols-outlined text-xl ml-2 ${
                          selected ? 'text-primary' : 'text-outline'
                        }`}
                      >
                        {option.icon}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Other Pets */}
            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <div>
                <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">pets</span>
                  <span>Você tem outros animais atualmente?</span>
                </legend>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Conte sobre os atuais moradores de quatro patas:
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    {
                      value: 'cao',
                      title: 'Sim, tenho cão',
                      sub: '1 cão amigável',
                      icon: 'sound_detection_dog_barking',
                    },
                    {
                      value: 'gato',
                      title: 'Sim, tenho gato',
                      sub: '1 ou mais felinos',
                      icon: 'cruelty_free',
                    },
                    {
                      value: 'ambos',
                      title: 'Sim, cão e gato',
                      sub: 'Lar multiespécie',
                      icon: 'diversity_2',
                    },
                    {
                      value: 'nenhum',
                      title: 'Não tenho pets',
                      sub: `${pet.name} será único(a)`,
                      icon: 'block',
                    },
                  ] as const
                ).map((option) => {
                  const selected = draft.otherPets === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl cursor-pointer text-center transition-all ${
                        selected
                          ? 'border-2 border-primary bg-primary-fixed/20'
                          : 'border border-outline-variant/60 bg-surface hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="otherPets"
                        checked={selected}
                        onChange={() => onUpdateDraft({ otherPets: option.value })}
                        className="sr-only"
                      />
                      <span
                        className={`material-symbols-outlined text-2xl mb-1 ${
                          selected ? 'text-primary' : 'text-outline'
                        }`}
                      >
                        {option.icon}
                      </span>
                      <span className="text-xs font-bold text-on-surface">{option.title}</span>
                      <span className="text-[11px] text-outline">{option.sub}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Household */}
            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <div>
                <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">group</span>
                  <span>Quem mora com você?</span>
                </legend>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Todos na casa devem concordar com a chegada de {pet.name}:
                </p>
              </div>
              <div className="space-y-2">
                {(
                  [
                    {
                      value: 'adultos_criancas',
                      title: 'Adultos e crianças',
                      sub: 'Convivência supervisionada e afetuosa',
                      icon: 'family_restroom',
                    },
                    {
                      value: 'apenas_adultos',
                      title: 'Apenas adultos',
                      sub: 'Casal ou familiares adultos',
                      icon: 'escalator_warning',
                    },
                    {
                      value: 'moro_sozinho',
                      title: 'Moro sozinho(a)',
                      sub: 'Companhia leal para o dia a dia',
                      icon: 'person',
                    },
                  ] as const
                ).map((option) => {
                  const selected = draft.household === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-center p-3.5 rounded-2xl cursor-pointer transition-all ${
                        selected
                          ? 'border-2 border-primary bg-primary-fixed/20'
                          : 'border border-outline-variant/60 bg-surface hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="household"
                        checked={selected}
                        onChange={() => onUpdateDraft({ household: option.value })}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 shrink-0 ${
                          selected ? 'border-primary bg-primary' : 'border-outline'
                        }`}
                      >
                        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-semibold text-on-surface block">
                          {option.title}
                        </span>
                        <span className="text-xs text-outline">{option.sub}</span>
                      </div>
                      <span
                        className={`material-symbols-outlined text-xl ${
                          selected ? 'text-primary' : 'text-outline'
                        }`}
                      >
                        {option.icon}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Motivation */}
            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <div>
                <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined fill-icon text-secondary text-xl">
                    favorite
                  </span>
                  <span>Por que você quer adotar {pet.name}?</span>
                </legend>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Conte um pouco sobre como será o novo cantinho e a rotina:
                </p>
              </div>
              <textarea
                rows={4}
                maxLength={500}
                value={draft.motivation}
                onChange={(e) => onUpdateDraft({ motivation: e.target.value })}
                placeholder={`Ex: Trabalho híbrido, temos um espaço acolhedor e muito carinho para compartilhar com ${pet.name}...`}
                className="w-full p-4 rounded-2xl bg-surface border border-outline-variant text-on-surface text-sm placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
              />
              <div className="flex justify-between items-center text-xs text-outline px-1">
                <span>Opcional, porém valorizado pela ONG</span>
                <span className="tabular-nums">{draft.motivation.length}/500</span>
              </div>
            </fieldset>

            <div className="pt-2 space-y-3">
              <button
                type="submit"
                className="w-full h-[54px] rounded-full bg-primary hover:bg-primary-container active:scale-[0.98] text-on-primary text-base font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <span>Continuar para Rotina &amp; Cuidados</span>
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
              <button
                type="button"
                onClick={onSaveDraft}
                className="w-full h-12 rounded-full bg-surface-container-lowest border border-outline-variant/60 hover:bg-surface-container text-on-surface-variant text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">bookmark_border</span>
                <span>Salvar rascunho e continuar depois</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <form onSubmit={handleStep2Submit} className="space-y-6">
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-3xl p-4 flex gap-3 items-start">
              <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant shrink-0 mt-0.5">
                <span className="material-symbols-outlined fill-icon text-lg">favorite</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Queremos conhecer como será o dia a dia de {pet.name} com você para garantir que a
                adaptação seja tranquila e repleta de carinho!
              </p>
            </div>

            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span>Tempo que o pet ficará sozinho por dia</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {(
                  [
                    {
                      value: 'home_office',
                      title: 'Menos de 2 horas (Home office)',
                      sub: 'Presença frequente durante os dias úteis.',
                    },
                    {
                      value: '2_4_horas',
                      title: '2 a 4 horas',
                      sub: 'Períodos intermediários com pausas.',
                    },
                    {
                      value: '4_6_horas',
                      title: '4 a 6 horas',
                      sub: 'Jornada parcial de trabalho presencial.',
                    },
                    {
                      value: 'mais_6_horas',
                      title: 'Mais de 6 horas',
                      sub: 'Jornada integral presencial.',
                    },
                  ] as const
                ).map((option) => {
                  const selected = draft.aloneTime === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-start gap-3 p-3.5 rounded-2xl cursor-pointer transition-all ${
                        selected
                          ? 'bg-primary-fixed/20 border-2 border-primary'
                          : 'bg-surface border border-outline-variant/40 hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="aloneTime"
                        checked={selected}
                        onChange={() => onUpdateDraft({ aloneTime: option.value })}
                        className="mt-1 text-primary focus:ring-primary h-4 w-4"
                      />
                      <div>
                        <span className="text-sm font-bold text-on-surface block">
                          {option.title}
                        </span>
                        <span className="text-xs text-on-surface-variant">{option.sub}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-primary-fixed/40 rounded-xl text-primary text-xs font-medium">
                <span className="material-symbols-outlined text-[18px]">info</span>
                <span>
                  {pet.name} se adapta bem com enriquecimento ambiental e carinho diário.
                </span>
              </div>
            </fieldset>

            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">directions_walk</span>
                <span>Rotina de Passeios / Estímulos</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {(
                  [
                    { value: '1_vez', title: '1 vez ao dia (30 min)', badge: '' },
                    { value: '2_3_vezes', title: '2 a 3 vezes ao dia', badge: `Ideal para ${pet.name}` },
                    { value: 'mais_3_vezes', title: 'Mais de 3 vezes / Quintal livre', badge: '' },
                  ] as const
                ).map((option) => {
                  const selected = draft.walkRoutine === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-center justify-between p-3.5 rounded-2xl cursor-pointer transition-all ${
                        selected
                          ? 'bg-primary-fixed/20 border-2 border-primary'
                          : 'bg-surface border border-outline-variant/40 hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="walkRoutine"
                          checked={selected}
                          onChange={() => onUpdateDraft({ walkRoutine: option.value })}
                          className="text-primary focus:ring-primary h-4 w-4"
                        />
                        <span className="text-sm font-bold text-on-surface">{option.title}</span>
                      </div>
                      {option.badge && (
                        <span className="text-[11px] font-bold text-primary">{option.badge}</span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">bed</span>
                <span>Onde {pet.name} vai dormir?</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {(
                  [
                    {
                      value: 'dentro_quarto',
                      title: 'Dentro de casa (no meu quarto ou caminha)',
                      sub: 'Confortável junto à família e protegido.',
                    },
                    {
                      value: 'area_interna',
                      title: 'Área interna da casa (sala/corredor)',
                      sub: 'Caminha própria em espaço social seguro.',
                    },
                    {
                      value: 'varanda_coberta',
                      title: 'Varanda ou área externa coberta',
                      sub: 'Área protegida contra chuva e ventania.',
                    },
                  ] as const
                ).map((option) => {
                  const selected = draft.sleepSpot === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-start gap-3 p-3.5 rounded-2xl cursor-pointer transition-all ${
                        selected
                          ? 'bg-primary-fixed/20 border-2 border-primary'
                          : 'bg-surface border border-outline-variant/40 hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="sleepSpot"
                        checked={selected}
                        onChange={() => onUpdateDraft({ sleepSpot: option.value })}
                        className="mt-1 text-primary focus:ring-primary h-4 w-4"
                      />
                      <div>
                        <span className="text-sm font-bold text-on-surface block">
                          {option.title}
                        </span>
                        <span className="text-xs text-on-surface-variant">{option.sub}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <legend className="text-lg font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">health_and_safety</span>
                <span>Cuidados Veterinários &amp; Orçamento</span>
              </legend>
              <div className="flex flex-col gap-3 pt-1">
                <label className="flex items-start gap-3.5 p-4 rounded-2xl border border-primary/30 bg-primary-fixed/15 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.vetBudgetAgreed}
                    onChange={(e) => onUpdateDraft({ vetBudgetAgreed: e.target.checked })}
                    className="mt-0.5 rounded text-primary focus:ring-primary h-5 w-5"
                  />
                  <span className="text-sm text-on-surface font-medium leading-snug">
                    Estou ciente e preparado para custos com vacinas anuais, ração de qualidade e
                    visitas veterinárias preventivas.
                  </span>
                </label>

                <label className="flex items-start gap-3.5 p-4 rounded-2xl border border-primary/30 bg-primary-fixed/15 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.emergencyNetworkAgreed}
                    onChange={(e) => onUpdateDraft({ emergencyNetworkAgreed: e.target.checked })}
                    className="mt-0.5 rounded text-primary focus:ring-primary h-5 w-5"
                  />
                  <span className="text-sm text-on-surface font-medium leading-snug">
                    Em caso de emergência ou viagem, tenho rede de apoio ou hotelzinho confiável.
                  </span>
                </label>
              </div>
            </fieldset>

            <section className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-2">
              <label
                htmlFor="adaptacao"
                className="text-lg font-bold text-on-surface flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-primary">volunteer_activism</span>
                <span>Adaptação &amp; Paciência</span>
              </label>
              <p className="text-xs text-on-surface-variant">
                Como você planeja lidar com o período inicial de adaptação (primeiras semanas)?
              </p>
              <textarea
                id="adaptacao"
                rows={4}
                value={draft.adaptationPlan}
                onChange={(e) => onUpdateDraft({ adaptationPlan: e.target.value })}
                placeholder="Ex: Tirei alguns dias de folga para ficar com ela, comprei caminha e brinquedos, e terei calma com a adaptação..."
                className="w-full p-4 rounded-2xl bg-surface border border-outline-variant/60 text-on-surface placeholder:text-outline text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
              />
            </section>

            <div className="flex flex-col gap-3 pt-1">
              <button
                type="submit"
                className="w-full h-14 bg-primary text-on-primary text-base font-bold rounded-full shadow-md flex items-center justify-center gap-2 hover:bg-primary-container active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Continuar para Termo &amp; Envio</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
              <button
                type="button"
                onClick={onSaveDraft}
                className="w-full h-12 bg-surface-container-lowest border border-outline-variant/50 text-on-surface text-sm font-semibold rounded-full hover:bg-surface-container flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-outline">
                  bookmark_border
                </span>
                <span>Salvar rascunho e continuar depois</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <form onSubmit={handleStep3Submit} className="space-y-5">
            {/* Summary of Application */}
            <section className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    assignment
                  </span>
                  <h3 className="text-base text-on-surface font-bold">Resumo da sua Proposta</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onGoToStep(1)}
                  className="text-primary hover:text-primary-container text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>Editar</span>
                  <span className="material-symbols-outlined text-[16px]">edit</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5 text-sm">
                <div className="bg-surface-container-low/70 rounded-2xl p-3 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    person
                  </span>
                  <div>
                    <p className="font-semibold text-on-surface">Adotante Responsável</p>
                    <p className="text-on-surface-variant text-xs">
                      {draft.fullName} · {draft.neighborhood}, {draft.city}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-low/70 rounded-2xl p-3 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    home
                  </span>
                  <div>
                    <p className="font-semibold text-on-surface">Moradia &amp; Espaço</p>
                    <p className="text-on-surface-variant text-xs">
                      {HOUSING_LABELS[draft.housingType]}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-low/70 rounded-2xl p-3 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    group
                  </span>
                  <div>
                    <p className="font-semibold text-on-surface">Convivência &amp; Pets</p>
                    <p className="text-on-surface-variant text-xs">
                      {OTHER_PETS_LABELS[draft.otherPets]} · {HOUSEHOLD_LABELS[draft.household]}
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-low/70 rounded-2xl p-3 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    schedule
                  </span>
                  <div>
                    <p className="font-semibold text-on-surface">Rotina Diária</p>
                    <p className="text-on-surface-variant text-xs">
                      {ALONE_TIME_LABELS[draft.aloneTime]} ·{' '}
                      {WALK_ROUTINE_LABELS[draft.walkRoutine]}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Adoption Agreement Terms */}
            <section className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/30 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">
                    gavel
                  </span>
                  <h3 className="text-base text-on-surface font-bold">
                    Termo de Adoção Responsável
                  </h3>
                </div>
                <span className="text-xs text-outline font-semibold">5 cláusulas</span>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                Ao assinar e submeter este termo, você firma um compromisso legal e afetivo com a
                integridade e proteção de {pet.name}:
              </p>

              <div className="bg-surface-container-low/80 rounded-2xl p-4 max-h-56 overflow-y-auto custom-scroll border border-outline-variant/20 space-y-3 text-xs leading-relaxed text-on-surface-variant">
                <div className="space-y-1">
                  <h4 className="font-bold text-on-surface">
                    1. Compromisso de Vida &amp; Longevidade
                  </h4>
                  <p>
                    Compreendo que a adoção é para toda a vida de {pet.name} (estimada em 12 a 15+
                    anos) e não o(a) abandonarei sob nenhuma circunstância pessoal ou de mudança.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-on-surface">
                    2. Assistência Veterinária &amp; Saúde
                  </h4>
                  <p>
                    Garantirei calendário de vacinação anual, vermifugação periódica, controle de
                    ectoparasitas, ração de qualidade e cuidados veterinários preventivos.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-on-surface">
                    3. Segurança, Contenção e Bem-estar
                  </h4>
                  <p>
                    Manterei o ambiente residencial 100% seguro sem rotas de fuga ou janelas
                    abertas sem tela, conduzindo sempre com peitoral seguro e guia em passeios.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-on-surface">4. Acompanhamento Pós-adoção</h4>
                  <p>
                    Concordo em enviar atualizações em fotos/vídeos e receber visitas amigáveis de
                    voluntários da {pet.ngoName} nos primeiros meses para garantir uma boa adaptação
                    mútua.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-on-surface">5. Devolução Responsável &amp; Ética</h4>
                  <p>
                    Em caso de extrema impossibilidade imprevista de permanência, comprometo-me a
                    contatar imediatamente a {pet.ngoName} para acolhimento, jamais repassando a
                    terceiros ou abrigos não credenciados.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.termsAccepted}
                    onChange={(e) => onUpdateDraft({ termsAccepted: e.target.checked })}
                    className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 cursor-pointer"
                  />
                  <span className="text-xs text-on-surface leading-snug">
                    <strong className="font-bold">Li e concordo integralmente</strong> com o Termo
                    de Adoção Responsável do Aumigo e da {pet.ngoName}.{' '}
                    <span className="text-secondary font-bold">*</span>
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.whatsappAuthorized}
                    onChange={(e) => onUpdateDraft({ whatsappAuthorized: e.target.checked })}
                    className="mt-0.5 rounded border-outline-variant text-primary focus:ring-primary w-5 h-5 cursor-pointer"
                  />
                  <span className="text-xs text-on-surface-variant leading-snug">
                    Autorizo contato da ONG via{' '}
                    <strong className="text-primary">WhatsApp</strong> para agendamento de bate-papo
                    e visita virtual de verificação do lar.
                  </span>
                </label>
              </div>
            </section>

            {/* Trust Badge Card */}
            <section className="bg-primary-fixed/30 border border-primary-fixed-dim/50 rounded-2xl p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined fill-icon text-[20px]">security</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                <strong className="text-primary font-bold">Envio 100% Seguro:</strong> A equipe da
                ONG responderá à sua proposta em até <strong>48 horas úteis</strong> diretamente
                pelo app.
              </p>
            </section>

            <section className="space-y-2.5 pt-1">
              <button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary-container text-on-primary rounded-full text-base font-bold shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Enviar Proposta de Adoção</span>
                <span className="material-symbols-outlined fill-icon text-xl">pets</span>
              </button>
              <button
                type="button"
                onClick={() => onGoToStep(2)}
                className="w-full h-12 bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/50 text-on-surface-variant rounded-full text-sm font-semibold transition-all cursor-pointer"
              >
                Revisar passos anteriores
              </button>
            </section>
          </form>
        )}
      </main>
    </div>
  );
};

interface ProposalSuccessProps {
  proposal: AdoptionProposal;
  userEmail: string;
  userPhone: string;
  onNavigate: (route: ScreenRoute) => void;
}

export const ProposalSuccessScreen: React.FC<ProposalSuccessProps> = ({
  proposal,
  userEmail,
  userPhone,
  onNavigate,
}) => {
  return (
    <main className="max-w-xl mx-auto px-5 sm:px-6 pt-6 pb-24 space-y-6">
      <section className="text-center pt-2">
        <div className="inline-flex items-center justify-center relative mb-4">
          <div className="w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined fill-icon text-primary text-4xl">
              celebration
            </span>
          </div>
          <div className="absolute -bottom-1 -right-1 bg-secondary text-on-secondary rounded-full p-1.5 shadow-md flex items-center justify-center">
            <span className="material-symbols-outlined fill-icon text-base">favorite</span>
          </div>
        </div>

        <div className="mb-2">
          <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold">
            <span className="material-symbols-outlined fill-icon text-xs">check_circle</span>
            <span>Proposta Enviada com Sucesso!</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight mb-2">
          Obrigado por abrir seu coração para {proposal.petName}!
        </h1>
        <p className="text-base text-on-surface-variant max-w-md mx-auto">
          Sua solicitação de adoção foi entregue com carinho para a equipe da{' '}
          <span className="font-semibold text-primary">{proposal.ngoName}</span>.
        </p>
      </section>

      {/* Request Summary */}
      <section className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-outline-variant/30">
            <SmartImage
              src={proposal.petImage}
              alt={proposal.petName}
              className="w-full h-full object-cover"
              fallbackLabel={proposal.petName}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-on-surface truncate">{proposal.petName}</h2>
              <span className="text-xs font-bold text-primary">· Verificada</span>
            </div>
            <p className="text-sm text-on-surface-variant mt-0.5 truncate">{proposal.petMeta}</p>
            <div className="flex items-center gap-1 text-on-surface-variant text-sm mt-1">
              <span className="material-symbols-outlined text-sm text-primary">domain</span>
              <span className="truncate">{proposal.ngoName}</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-outline block uppercase">
              Nº DO PROTOCOLO
            </span>
            <span className="text-base font-bold text-on-surface tracking-wide tabular-nums">
              {proposal.protocol}
            </span>
          </div>
          <div className="sm:text-right">
            <span className="text-[11px] font-bold text-outline block uppercase">
              DATA &amp; HORA
            </span>
            <span className="text-sm text-on-surface-variant font-medium tabular-nums">
              {proposal.submittedAt}
            </span>
          </div>
        </div>

        <div className="bg-tertiary-fixed/40 rounded-2xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-tertiary text-xl">hourglass_top</span>
            <div>
              <span className="text-[11px] text-on-tertiary-fixed-variant block">Status Atual</span>
              <span className="text-sm font-bold text-tertiary">{proposal.statusLabel}</span>
            </div>
          </div>
          <span className="text-xs font-bold text-tertiary tabular-nums">Passo 2 de 4</span>
        </div>
      </section>

      {/* Next Steps Timeline */}
      <section className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">timeline</span>
            <h3 className="text-lg font-bold text-on-surface">Próximos Passos</h3>
          </div>
          <span className="text-xs font-semibold text-on-surface-variant">Passo 2 de 4</span>
        </div>

        <div className="relative pl-6 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant/40">
          <div className="relative">
            <div className="absolute -left-6 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-sm font-bold">check</span>
            </div>
            <div className="pl-2">
              <h4 className="text-sm font-bold text-on-surface">
                Proposta recebida pela {proposal.ngoName}
              </h4>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Seus dados cadastrais e respostas do questionário foram entregues com segurança.
              </p>
              <span className="inline-block mt-1 text-xs text-primary font-semibold">
                Concluído hoje
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-0 w-6 h-6 rounded-full bg-tertiary-fixed border-2 border-tertiary flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined text-sm font-bold">sync</span>
            </div>
            <div className="pl-2">
              <h4 className="text-sm font-bold text-tertiary">
                Análise de perfil e compatibilidade do lar
              </h4>
              <p className="text-xs text-on-surface-variant mt-0.5">
                A equipe de cuidadores avalia o espaço e rotina para garantir o bem-estar mútuo.
              </p>
              <span className="inline-flex items-center gap-1 mt-1 text-xs text-tertiary font-bold">
                <span className="material-symbols-outlined text-xs">schedule</span>
                <span>Estimativa: até 48 horas úteis</span>
              </span>
            </div>
          </div>

          <div className="relative opacity-70">
            <div className="absolute -left-6 top-0 w-6 h-6 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-outline">
              <span className="text-xs font-bold">3</span>
            </div>
            <div className="pl-2">
              <h4 className="text-sm font-bold text-on-surface">
                Contato por WhatsApp para entrevista
              </h4>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Um bate-papo descontraído com os voluntários e tour virtual pelo seu espaço.
              </p>
            </div>
          </div>

          <div className="relative opacity-70">
            <div className="absolute -left-6 top-0 w-6 h-6 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-outline">
              <span className="text-xs font-bold">4</span>
            </div>
            <div className="pl-2">
              <h4 className="text-sm font-bold text-on-surface">
                Agendamento para conhecer {proposal.petName} e assinatura formal
              </h4>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Encontro presencial de afeto e finalização do Termo Oficial de Adoção Responsável.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Card */}
      <section className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 p-5 shadow-xs space-y-3.5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary-fixed/60 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-xl">mark_email_read</span>
          </div>
          <div className="text-sm text-on-surface-variant">
            Enviamos uma cópia detalhada da sua proposta para o e-mail:
            <span className="font-bold text-on-surface block mt-0.5">{userEmail}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-secondary-fixed/30 border border-secondary-fixed-dim/40 p-3.5 flex items-start gap-3">
          <span className="material-symbols-outlined text-secondary text-xl shrink-0 mt-0.5">
            chat
          </span>
          <div className="text-sm text-on-surface">
            <strong className="font-semibold text-secondary">Fique atenta ao seu WhatsApp:</strong>
            <span className="block text-on-surface-variant mt-0.5">
              A equipe da {proposal.ngoName} entrará em contato direto pelo telefone{' '}
              <strong>{userPhone}</strong>.
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-3 pt-1">
        <button
          type="button"
          onClick={() => onNavigate('processes')}
          className="w-full h-14 rounded-full bg-primary-container text-on-primary text-base font-bold flex items-center justify-center gap-2 shadow-md hover:bg-primary active:scale-[0.98] transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">assignment</span>
          <span>Acompanhar em Meus Processos</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('adopt')}
          className="w-full h-12 rounded-full bg-surface-container-lowest border-2 border-outline-variant/40 text-on-surface text-sm font-bold flex items-center justify-center gap-2 hover:border-primary hover:text-primary active:scale-[0.98] transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">pets</span>
          <span>Explorar outros pets</span>
        </button>
      </section>
    </main>
  );
};
