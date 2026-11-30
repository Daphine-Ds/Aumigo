import React, { useState } from 'react';
import { FAQS, HOW_IT_WORKS_HERO_IMAGE, HOW_IT_WORKS_STEPS } from '../data/mockData';
import { ScreenRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface HowItWorksScreenProps {
  onNavigate: (route: ScreenRoute) => void;
}

export const HowItWorksScreen: React.FC<HowItWorksScreenProps> = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const stepData = HOW_IT_WORKS_STEPS[activeStep];

  return (
    <main className="max-w-5xl mx-auto px-4 md:px-6 pt-6 pb-16 space-y-8">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
            <span className="text-primary font-bold uppercase tracking-wider">Guia Prático</span>
            <span aria-hidden="true">·</span>
            <span>Jornada de Adoção Responsável</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight text-balance">
            Como funciona a adoção responsável
          </h1>

          <p className="text-base text-on-surface-variant leading-relaxed">
            Adotar é um ato de respeito e compromisso mútuo. Conectamos corações preparados a cães e
            gatos que aguardam um lar definitivo com apoio em cada etapa.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('adopt')}
              className="px-6 h-12 rounded-full bg-secondary hover:opacity-95 text-on-secondary text-sm font-bold flex items-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">pets</span>
              <span>Ver pets disponíveis</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('readiness')}
              className="px-5 h-12 rounded-full bg-surface-container-lowest border border-outline-variant/60 hover:border-primary text-on-surface text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-lg">checklist_rtl</span>
              <span>Fazer teste de prontidão</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-sm border border-outline-variant/40 bg-surface-container-lowest min-h-[240px]">
          <SmartImage
            src={HOW_IT_WORKS_HERO_IMAGE}
            alt="Golden retriever e gatinho dormindo juntos"
            className="w-full h-full object-cover object-center"
            fallbackLabel="Adoção Responsável Aumigo"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
            <div className="flex items-center gap-1.5 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-full text-on-surface">
              <span className="material-symbols-outlined fill-icon text-secondary text-sm">
                verified
              </span>
              <span>100% Vacinados &amp; Avaliados</span>
            </div>
            <span className="bg-primary-container text-on-primary px-3 py-1.5 rounded-full">
              Passo a Passo
            </span>
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Selector */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-on-surface">4 passos para o novo amigo</h2>
            <p className="text-sm text-outline">Processo ético, acolhedor e transparente</p>
          </div>
          <span className="text-xs font-bold text-primary">100% Online · Sem taxas</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 p-1.5 bg-surface-container-low rounded-2xl border border-outline-variant/30">
          {(
            [
              { idx: 1, num: '01', label: 'Busca' },
              { idx: 2, num: '02', label: 'Histórico' },
              { idx: 3, num: '03', label: 'Proposta' },
              { idx: 4, num: '04', label: 'Encontro' },
            ] as const
          ).map((tab) => {
            const active = activeStep === tab.idx;
            return (
              <button
                key={tab.idx}
                type="button"
                onClick={() => setActiveStep(tab.idx)}
                className={`flex flex-col items-center py-2.5 px-2 rounded-xl transition-all cursor-pointer ${
                  active
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high/60'
                }`}
              >
                <span className="text-xs font-bold tabular-nums">{tab.num}</span>
                <span className="text-xs truncate max-w-full">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Active Step Display Card */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-xs space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed/80 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-2xl">{stepData.icon}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-primary block">
                Passo {stepData.number} · {stepData.badge}
              </span>
              <h3 className="text-xl font-bold text-on-surface">{stepData.title}</h3>
            </div>
          </div>

          <p className="text-base text-on-surface-variant leading-relaxed">
            {stepData.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stepData.highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-surface-container-low/70 text-on-surface"
              >
                <span className="material-symbols-outlined text-primary text-lg">{h.icon}</span>
                <span className="text-sm font-medium">{h.text}</span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-surface-container-low rounded-2xl flex items-center gap-2.5 border border-outline-variant/30">
            <span className="material-symbols-outlined text-tertiary text-lg">lightbulb</span>
            <p className="text-sm text-on-surface-variant">{stepData.tip}</p>
          </div>
        </div>
      </section>

      {/* Readiness Checklist Banner */}
      <section className="bg-gradient-to-r from-surface-container-low to-surface-container-lowest rounded-3xl p-6 border border-primary-fixed-dim/60 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined fill-icon text-2xl">checklist_rtl</span>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">
              Autoavaliação Rápida
            </span>
            <h3 className="text-xl font-bold text-on-surface">Você está pronto para adotar?</h3>
            <p className="text-sm text-on-surface-variant max-w-xl">
              Descubra se o seu lar, rotina e orçamento estão prontos para receber um novo amigo com
              nosso checklist interativo de prontidão.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('readiness')}
          className="w-full md:w-auto shrink-0 bg-primary hover:bg-primary-container text-on-primary rounded-full py-3.5 px-6 flex items-center justify-center gap-2 shadow-xs font-bold text-sm transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined fill-icon text-primary-fixed text-lg">
            favorite
          </span>
          <span>Fazer teste de prontidão</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </section>

      {/* Trust Badge Ribbon */}
      <div className="bg-primary-fixed/30 border border-primary-fixed-dim/60 rounded-3xl p-5 flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
          <span className="material-symbols-outlined">volunteer_activism</span>
        </div>
        <div>
          <p className="text-sm text-on-surface font-bold">
            Parceria com mais de 80 ONGs auditadas
          </p>
          <p className="text-sm text-on-surface-variant">
            Todos os animais recebem protocolo vacinal em dia e acompanhamento comportamental sério.
          </p>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-on-surface">Perguntas Frequentes</h2>
        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-surface-container-low/50 transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-on-surface">
                    {faq.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-primary transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/20 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
