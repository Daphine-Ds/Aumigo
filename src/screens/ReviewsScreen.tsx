import React, { useMemo, useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { NGO, ReviewStory } from '../types';

type ReviewFilter = 'todas' | 'cachorro' | 'gato' | 'ongs' | 'fotos';

interface ReviewsScreenProps {
  reviews: ReviewStory[];
  ngos: NGO[];
  likedReviewIds: string[];
  onToggleHelpful: (reviewId: string) => void;
  onShareReview: (review: ReviewStory) => void;
  onOpenWriteReview: () => void;
  onSelectNgo: (ngo: NGO) => void;
}

export const ReviewsScreen: React.FC<ReviewsScreenProps> = ({
  reviews,
  ngos,
  likedReviewIds,
  onToggleHelpful,
  onShareReview,
  onOpenWriteReview,
  onSelectNgo,
}) => {
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('todas');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllNgos, setShowAllNgos] = useState(false);

  const filteredReviews = useMemo(() => {
    return reviews.filter((rev) => {
      if (activeFilter === 'cachorro' && rev.category !== 'cachorro') return false;
      if (activeFilter === 'gato' && rev.category !== 'gato') return false;
      if (activeFilter === 'fotos' && !rev.hasPhoto) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          rev.authorTitle.toLowerCase().includes(q) ||
          rev.petSubtitle.toLowerCase().includes(q) ||
          rev.quote.toLowerCase().includes(q) ||
          rev.ngoName.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [reviews, activeFilter, searchQuery]);

  const displayedNgos = showAllNgos || activeFilter === 'ongs' ? ngos : ngos.slice(0, 3);

  const filterChips: { id: ReviewFilter; label: string; count?: number; icon?: string }[] = [
    { id: 'todas', label: 'Todas', count: 342 + (reviews.length - 3) },
    { id: 'cachorro', label: 'Cachorros', icon: 'pets' },
    { id: 'gato', label: 'Gatos', icon: 'cruelty_free' },
    { id: 'ongs', label: 'ONGs Parceiras', icon: 'domain' },
    { id: 'fotos', label: 'Com Fotos', icon: 'photo_camera' },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 md:px-6 pt-5 pb-16 space-y-6">
      {/* Header & Main CTA */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
            Avaliações &amp; Histórias
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Famílias transformadas pelo amor responsável
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowSearch((prev) => !prev)}
            aria-label="Buscar relatos"
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
              showSearch
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-lowest border-outline-variant/50 text-on-surface-variant hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined">search</span>
          </button>
          <button
            type="button"
            onClick={onOpenWriteReview}
            className="h-11 px-5 bg-primary hover:bg-primary-container text-on-primary rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined fill-icon text-lg">rate_review</span>
            <span>Contar Minha História &amp; Avaliar</span>
          </button>
        </div>
      </section>

      {/* Expandable Search Input */}
      {showSearch && (
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-outline pointer-events-none">
            <span className="material-symbols-outlined text-xl">search</span>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por tutor, pet ou ONG parceira..."
            className="w-full h-12 pl-11 pr-10 rounded-2xl bg-surface-container-lowest border border-outline-variant/60 text-sm text-on-surface outline-none focus:border-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpar busca"
              className="absolute inset-y-0 right-3 flex items-center text-outline hover:text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>
      )}

      {/* 2. Resumo de Satisfação da Comunidade */}
      <section className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-5 md:p-6 shadow-xs relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-36 h-36 bg-primary-fixed/40 rounded-full blur-2xl pointer-events-none"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/20 pb-5 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-primary-fixed flex flex-col items-center justify-center text-primary font-extrabold shadow-inner shrink-0">
              <span className="text-2xl leading-none tabular-nums">4.9</span>
              <span className="material-symbols-outlined fill-icon text-amber-600 text-sm mt-0.5">
                star
              </span>
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-600">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="material-symbols-outlined fill-icon text-base">
                    star
                  </span>
                ))}
              </div>
              <p className="text-sm font-bold text-on-surface mt-0.5">Satisfação Excepcional</p>
              <p className="text-xs text-outline tabular-nums">
                Baseado em 1.280+ avaliações reais
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold">
              <span className="material-symbols-outlined fill-icon text-sm">verified</span>
              <span>Auditado pela Comunidade</span>
            </span>
          </div>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 relative z-10">
          <div className="bg-surface-container-low rounded-2xl p-3.5 border border-outline-variant/20 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">volunteer_activism</span>
            </div>
            <div>
              <p className="text-xl font-extrabold text-primary leading-tight tabular-nums">+3.400</p>
              <p className="text-xs text-on-surface-variant font-medium">Vidas transformadas</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-3.5 border border-outline-variant/20 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">health_and_safety</span>
            </div>
            <div>
              <p className="text-xl font-extrabold text-primary leading-tight tabular-nums">99.2%</p>
              <p className="text-xs text-on-surface-variant font-medium">Adaptação bem-sucedida</p>
            </div>
          </div>
        </div>

        {/* Trust summary row (clean unboxed metadata) */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-3.5 border-t border-outline-variant/20 text-xs font-semibold text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-primary">shield</span>
            <span>Processo Seguro</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-primary">support_agent</span>
            <span>Apoio Contínuo da ONG</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-primary">cruelty_free</span>
            <span>Adaptação Saudável</span>
          </span>
        </div>
      </section>

      {/* 3. Filter Chips */}
      <section className="overflow-x-auto no-scrollbar flex items-center gap-2 py-1">
        {filterChips.map((chip) => {
          const active = activeFilter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => setActiveFilter(chip.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shrink-0 whitespace-nowrap transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-lowest border border-outline-variant/60 text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {chip.icon && <span className="material-symbols-outlined text-base">{chip.icon}</span>}
              <span>
                {chip.label}
                {chip.count !== undefined ? ` (${chip.count})` : ''}
              </span>
            </button>
          );
        })}
      </section>

      {/* 4. Stories Feed + NGO Directory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Stories Feed */}
        {activeFilter !== 'ongs' && (
          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-on-surface">Histórias Recentes</h2>
              <span className="text-xs font-semibold text-outline tabular-nums">
                {filteredReviews.length}{' '}
                {filteredReviews.length === 1 ? 'relato exibido' : 'relatos exibidos'}
              </span>
            </div>

            {filteredReviews.length === 0 ? (
              <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-8 text-center space-y-3">
                <span className="material-symbols-outlined text-3xl text-primary">forum</span>
                <p className="font-bold text-on-surface">Nenhuma história encontrada</p>
                <p className="text-sm text-on-surface-variant">
                  Altere os filtros ou compartilhe a sua própria história de adoção!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('todas');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold cursor-pointer"
                >
                  Mostrar todas
                </button>
              </div>
            ) : (
              filteredReviews.map((review) => {
                const isLiked = likedReviewIds.includes(review.id);
                const helpfulTotal = review.helpfulCount + (isLiked ? 1 : 0);
                return (
                  <article
                    key={review.id}
                    className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-5 shadow-xs hover:shadow-md transition-shadow space-y-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <SmartImage
                          src={review.avatarUrl}
                          alt={review.authorTitle}
                          className="w-11 h-11 rounded-full object-cover border border-outline-variant/40 shrink-0"
                          fallbackLabel={review.authorTitle}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold text-on-surface truncate">
                              {review.authorTitle}
                            </span>
                            <span className="material-symbols-outlined fill-icon text-primary text-base shrink-0">
                              verified
                            </span>
                          </div>
                          <p className="text-xs text-outline truncate">
                            {review.petSubtitle} · Adoção Verificada
                          </p>
                        </div>
                      </div>

                      <div className="flex text-amber-600 shrink-0">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <span key={idx} className="material-symbols-outlined fill-icon text-base">
                            star
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-on-surface leading-relaxed">{review.quote}</p>

                    {review.photoUrl && (
                      <div className="rounded-2xl overflow-hidden border border-outline-variant/30 h-52 bg-surface-container">
                        <SmartImage
                          src={review.photoUrl}
                          alt={review.authorTitle}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          fallbackLabel={review.authorTitle}
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2.5 border-t border-outline-variant/20 gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant min-w-0">
                        <span className="material-symbols-outlined text-base text-primary shrink-0">
                          home_health
                        </span>
                        <span className="truncate">{review.ngoName}</span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleHelpful(review.id)}
                          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full active:scale-95 transition-all cursor-pointer ${
                            isLiked
                              ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                              : 'bg-surface-container-low hover:bg-surface-container text-on-surface'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-base text-secondary ${
                              isLiked ? 'fill-icon' : ''
                            }`}
                          >
                            favorite
                          </span>
                          <span className="tabular-nums">Útil ({helpfulTotal})</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onShareReview(review)}
                          aria-label={`Compartilhar relato de ${review.authorTitle}`}
                          className="w-9 h-9 rounded-full flex items-center justify-center bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-base">share</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        )}

        {/* Right: Top Rated Partner NGOs */}
        <section
          className={`${
            activeFilter === 'ongs' ? 'lg:col-span-12' : 'lg:col-span-5'
          } space-y-3`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">domain</span>
              <h2 className="text-xl font-bold text-on-surface">ONGs Mais Bem Avaliadas</h2>
            </div>
            {activeFilter !== 'ongs' && (
              <button
                type="button"
                onClick={() => setShowAllNgos((prev) => !prev)}
                className="text-xs font-bold text-primary hover:underline cursor-pointer"
              >
                {showAllNgos ? 'Mostrar menos' : 'Ver todas'}
              </button>
            )}
          </div>

          <div
            className={`grid gap-3 ${
              activeFilter === 'ongs' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {displayedNgos.map((ngo) => (
              <div
                key={ngo.id}
                className="bg-surface-container-lowest border border-outline-variant/40 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-xl ${ngo.accentBg} ${ngo.accentText} flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-2xl">{ngo.icon}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-on-surface truncate">{ngo.name}</h3>
                    <div className="flex items-center gap-1 mt-0.5 text-xs">
                      <span className="material-symbols-outlined fill-icon text-amber-600 text-sm">
                        star
                      </span>
                      <span className="font-bold text-on-surface tabular-nums">
                        {ngo.rating.toFixed(1)}
                      </span>
                      <span className="text-outline tabular-nums">
                        ({ngo.reviewsCount} avaliações)
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums truncate">
                      {ngo.city} · {ngo.adoptionsCount} adoções
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectNgo(ngo)}
                  className="px-4 py-2 rounded-full border border-outline-variant text-xs font-bold text-primary hover:bg-primary-fixed/40 transition-colors shrink-0 cursor-pointer"
                >
                  Perfil
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
