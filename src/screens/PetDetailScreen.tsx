import React, { useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { Pet } from '../types';

interface PetDetailScreenProps {
  pet: Pet;
  isFavorite: boolean;
  onToggleFavorite: (petId: string) => void;
  onBack: () => void;
  onStartAdoption: (petId: string) => void;
  onOpenNgoChat: (ngoName: string, petName: string) => void;
  onShare: (pet: Pet) => void;
}

export const PetDetailScreen: React.FC<PetDetailScreenProps> = ({
  pet,
  isFavorite,
  onToggleFavorite,
  onBack,
  onStartAdoption,
  onOpenNgoChat,
  onShare,
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const photos = pet.gallery.length > 0 ? pet.gallery : [pet.image];
  const currentPhoto = photos[photoIndex] || pet.image;

  return (
    <div className="pb-40 md:pb-28">
      {/* Mobile Floating Back & Actions */}
      <div className="md:hidden sticky top-2 z-30 px-4 flex justify-between items-center pointer-events-none h-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar"
          className="pointer-events-auto translate-y-4 w-11 h-11 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface active:scale-95 transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="pointer-events-auto translate-y-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShare(pet)}
            aria-label="Compartilhar"
            className="w-11 h-11 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface active:scale-95 transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined">share</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(pet.id)}
            aria-label={`Favoritar ${pet.name}`}
            className={`w-11 h-11 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer ${
              isFavorite ? 'text-secondary' : 'text-on-surface-variant'
            }`}
          >
            <span className={`material-symbols-outlined ${isFavorite ? 'fill-icon' : ''}`}>
              favorite
            </span>
          </button>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-0 md:px-6 md:pt-6">
        {/* Desktop Breadcrumb & Quick Actions */}
        <div className="hidden md:flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            <span>Voltar para o catálogo</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onShare(pet)}
              className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer"
              aria-label="Compartilhar perfil"
            >
              <span className="material-symbols-outlined">share</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(pet.id)}
              className={`w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors cursor-pointer ${
                isFavorite ? 'text-secondary' : 'text-on-surface-variant'
              }`}
              aria-label={`Favoritar ${pet.name}`}
            >
              <span className={`material-symbols-outlined ${isFavorite ? 'fill-icon' : ''}`}>
                favorite
              </span>
            </button>
          </div>
        </div>

        {/* Hero Image Carousel */}
        <div className="relative w-full overflow-hidden md:rounded-3xl shadow-md bg-surface-container-low">
          <div className="relative aspect-[4/3] md:aspect-[16/10] w-full max-h-[460px]">
            <SmartImage
              src={currentPhoto}
              alt={`${pet.name} — foto ${photoIndex + 1}`}
              className="w-full h-full object-cover object-center"
              fallbackLabel={pet.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-primary text-on-primary uppercase tracking-wider font-bold">
                  {pet.status}
                </span>
                <span className="text-white/95">
                  {pet.sex} · Porte {pet.size} · {pet.ageLabel} ·{' '}
                  {pet.neutered ? (pet.sex === 'Fêmea' ? 'Castrada' : 'Castrado') : 'Vacinado'}
                </span>
              </div>

              {photos.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
                    }
                    className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Próxima foto"
                    onClick={() => setPhotoIndex((prev) => (prev + 1) % photos.length)}
                    className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                  </button>
                </div>
              )}
            </div>

            <div className="absolute top-4 left-4 hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 text-white backdrop-blur-md text-xs font-semibold tabular-nums">
              <span className="material-symbols-outlined text-[16px]">photo_camera</span>
              <span>
                {photoIndex + 1} / {photos.length} fotos
              </span>
            </div>
          </div>

          {/* Thumbnail Carousel Indicators */}
          {photos.length > 1 && (
            <div className="flex items-center justify-center gap-2 py-3 bg-surface-container-lowest border-b border-outline-variant/20">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Foto ${idx + 1}`}
                  onClick={() => setPhotoIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === photoIndex
                      ? 'w-8 bg-primary'
                      : 'w-2.5 bg-outline-variant hover:bg-on-surface-variant'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Main Content Canvas */}
        <div className="px-5 md:px-0 py-6 space-y-6">
          {/* Identity & Location Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl md:text-4xl text-on-surface font-extrabold tracking-tight">
                  {pet.name}
                </h1>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                  <span className="material-symbols-outlined fill-icon text-[16px]">verified</span>
                  <span>
                    {pet.vaccinated ? 'Vacinada' : 'Protocolo'} &amp;{' '}
                    {pet.neutered
                      ? pet.sex === 'Fêmea'
                        ? 'Castrada'
                        : 'Castrado'
                      : 'Vale-castração'}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant text-sm">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  location_on
                </span>
                <span>
                  {pet.location} · {pet.ngoName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-surface-container-low px-3.5 py-2 rounded-2xl border border-outline-variant/30">
              <span className="material-symbols-outlined text-primary text-[20px]">schedule</span>
              <div>
                <span className="block text-[11px] text-on-surface-variant leading-none">
                  Aguardando há
                </span>
                <span className="text-xs font-bold text-on-surface tabular-nums">
                  {pet.waitingTime}
                </span>
              </div>
            </div>
          </div>

          {/* Key Trait Bento Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <div className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-primary mb-1 text-2xl">cake</span>
              <span className="text-[11px] text-on-surface-variant">Idade</span>
              <span className="text-xs font-bold text-on-surface mt-0.5 tabular-nums">
                {pet.ageLabel}
              </span>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-primary mb-1 text-2xl">
                straighten
              </span>
              <span className="text-[11px] text-on-surface-variant">Porte</span>
              <span className="text-xs font-bold text-on-surface mt-0.5 tabular-nums">
                {pet.size} ({pet.weight})
              </span>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-secondary mb-1 text-2xl">
                {pet.sex === 'Fêmea' ? 'female' : 'male'}
              </span>
              <span className="text-[11px] text-on-surface-variant">Sexo</span>
              <span className="text-xs font-bold text-on-surface mt-0.5">{pet.sex}</span>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-tertiary mb-1 text-2xl">bolt</span>
              <span className="text-[11px] text-on-surface-variant">Energia</span>
              <span className="text-xs font-bold text-on-surface mt-0.5">{pet.energy}</span>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl p-3.5 border border-outline-variant/40 shadow-xs flex flex-col justify-center items-center text-center col-span-2 md:col-span-1">
              <span className="material-symbols-outlined text-primary mb-1 text-2xl">
                diversity_3
              </span>
              <span className="text-[11px] text-on-surface-variant">Convivência</span>
              <span className="text-xs font-bold text-on-surface mt-0.5">{pet.compatibility}</span>
            </div>
          </div>

          {/* Rescue Story */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-2xl">auto_stories</span>
              <h2 className="text-xl text-on-surface font-bold">
                Sobre {pet.name} &amp; História de Resgate
              </h2>
            </div>
            <div className="space-y-3 text-on-surface-variant text-base leading-relaxed">
              {pet.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-3 border-t border-outline-variant/20 flex flex-wrap gap-4 text-xs font-semibold text-on-surface">
              {pet.traits.map((trait, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[17px] text-primary">
                    {trait.icon}
                  </span>
                  <span>{trait.label}</span>
                </span>
              ))}
            </div>
          </section>

          {/* Health & Veterinary Vetting Checklist */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-2xl">
                  medical_services
                </span>
                <h2 className="text-xl text-on-surface font-bold">
                  Saúde e Cuidados Veterinários
                </h2>
              </div>
              <span className="text-xs font-bold text-primary">100% Vistoriado</span>
            </div>
            <p className="text-sm text-on-surface-variant">
              Todos os procedimentos foram realizados e atestados por médico-veterinário parceiro da
              plataforma Aumigo. Carteirinha digital disponível após início do processo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {pet.vetChecks.map((check, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 ${
                    idx === pet.vetChecks.length - 1 && pet.vetChecks.length % 2 === 1
                      ? 'sm:col-span-2'
                      : ''
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">{check.title}</p>
                    <p className="text-xs text-on-surface-variant">{check.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Responsible Shelter / NGO Partner Card */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-2xl">shield</span>
                <h2 className="text-xl text-on-surface font-bold">Abrigo Responsável</h2>
              </div>
              <span className="text-xs font-semibold text-on-surface-variant">ONG Verificada</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    {pet.ngoIcon}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-on-surface text-base">{pet.ngoName}</h3>
                    <span className="material-symbols-outlined fill-icon text-primary text-[18px]">
                      verified
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant mt-0.5 tabular-nums flex-wrap">
                    <span className="flex items-center text-tertiary font-bold gap-0.5">
                      <span className="material-symbols-outlined fill-icon text-[15px]">star</span>
                      {pet.ngoRating.toFixed(1)}
                    </span>
                    <span>·</span>
                    <span>{pet.location}</span>
                    <span>·</span>
                    <span>+{pet.ngoAdoptionsCount} adoções realizadas</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenNgoChat(pet.ngoName, pet.name)}
                className="px-4 py-2.5 rounded-full border border-outline-variant/80 hover:border-primary hover:text-primary text-on-surface text-xs font-bold transition-colors flex items-center justify-center gap-2 active:scale-95 bg-surface-container-lowest cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Tirar dúvidas sobre {pet.name}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-surface-container-high/40 text-on-surface-variant text-sm flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                verified_user
              </span>
              <span>
                <strong className="text-on-surface">Garantia Aumigo:</strong> Processo de adoção
                responsável com acompanhamento pós-adoção de 60 dias e assessoria comportamental
                gratuita.
              </span>
            </div>
          </section>

          {/* Adoption Requirements */}
          <section className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/40 shadow-xs space-y-3">
            <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[22px]">fact_check</span>
              <span>Requisitos para adotar {pet.name}</span>
            </h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              {pet.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                    done
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {/* Sticky Bottom CTA Action Bar */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/30 py-3 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="hidden sm:block">
            <span className="text-xs text-on-surface-variant block">Taxa de adoção</span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-primary">Gratuita</span>
              <span className="text-xs text-on-surface-variant line-through opacity-70 tabular-nums">
                R$ 150
              </span>
              <span className="text-[11px] font-bold text-primary">· Isento Aumigo</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onToggleFavorite(pet.id)}
              aria-label={`Favoritar ${pet.name}`}
              className={`sm:hidden w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center active:scale-95 transition-transform shrink-0 cursor-pointer ${
                isFavorite ? 'text-secondary border-secondary/50' : 'text-on-surface-variant'
              }`}
            >
              <span className={`material-symbols-outlined ${isFavorite ? 'fill-icon' : ''}`}>
                favorite
              </span>
            </button>
            <button
              type="button"
              onClick={() => onStartAdoption(pet.id)}
              className="flex-1 sm:flex-initial px-8 h-12 rounded-full bg-secondary hover:opacity-95 text-on-secondary text-sm font-bold shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined fill-icon text-[20px]">favorite</span>
              <span>Quero adotar {pet.name}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
