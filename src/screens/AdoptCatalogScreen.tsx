import React, { useMemo, useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { Pet, PetSize, ScreenRoute, SpeciesCategory } from '../types';

interface AdoptCatalogScreenProps {
  pets: Pet[];
  favoriteIds: string[];
  onToggleFavorite: (petId: string) => void;
  onSelectPet: (petId: string) => void;
  onNavigate: (route: ScreenRoute) => void;
  showFavoritesOnly: boolean;
  onSetShowFavoritesOnly: (val: boolean) => void;
  ngoFilter: string | null;
  onClearNgoFilter: () => void;
}

export const AdoptCatalogScreen: React.FC<AdoptCatalogScreenProps> = ({
  pets,
  favoriteIds,
  onToggleFavorite,
  onSelectPet,
  onNavigate,
  showFavoritesOnly,
  onSetShowFavoritesOnly,
  ngoFilter,
  onClearNgoFilter,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpecies, setActiveSpecies] = useState<SpeciesCategory>('cachorros');
  const [selectedSize, setSelectedSize] = useState<PetSize | 'Todos'>('Todos');
  const [selectedTemperament, setSelectedTemperament] = useState<string>('Todos');
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(15);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const speciesTabs: { id: SpeciesCategory; label: string; icon?: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'cachorros', label: 'Cachorros', icon: 'pets' },
    { id: 'gatos', label: 'Gatos' },
    { id: 'filhotes', label: 'Filhotes' },
    { id: 'idosinhos', label: 'Idosinhos' },
  ];

  const temperamentOptions = ['Todos', 'Muito dócil', 'Calmo', 'Brincalhão', 'Super Carinhosa'];
  const sizeOptions: (PetSize | 'Todos')[] = ['Todos', 'Pequeno', 'Médio', 'Grande'];
  const distanceOptions = [5, 10, 15, 30];

  const filteredPets = useMemo(() => {
    return pets.filter((pet) => {
      if (showFavoritesOnly && !favoriteIds.includes(pet.id)) return false;
      if (ngoFilter && pet.ngoName !== ngoFilter) return false;

      if (!showFavoritesOnly && !ngoFilter) {
        if (activeSpecies === 'cachorros' && pet.species !== 'cachorro') return false;
        if (activeSpecies === 'gatos' && pet.species !== 'gato') return false;
        if (activeSpecies === 'filhotes' && pet.ageGroup !== 'filhote') return false;
        if (activeSpecies === 'idosinhos' && pet.ageGroup !== 'idosinho') return false;
      }

      if (selectedSize !== 'Todos' && pet.size !== selectedSize) return false;
      if (
        selectedTemperament !== 'Todos' &&
        !pet.temperament.some((t) => t.toLowerCase().includes(selectedTemperament.toLowerCase()))
      ) {
        return false;
      }
      if (pet.distanceKm > maxDistanceKm) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          pet.name.toLowerCase().includes(q) ||
          pet.size.toLowerCase().includes(q) ||
          pet.location.toLowerCase().includes(q) ||
          pet.ngoName.toLowerCase().includes(q) ||
          pet.badges.some((b) => b.toLowerCase().includes(q)) ||
          pet.temperament.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }

      return true;
    });
  }, [
    pets,
    showFavoritesOnly,
    favoriteIds,
    ngoFilter,
    activeSpecies,
    selectedSize,
    selectedTemperament,
    maxDistanceKm,
    searchQuery,
  ]);

  const sectionHeading = showFavoritesOnly
    ? 'Seus Aumigos Favoritos'
    : ngoFilter
    ? `Pets de ${ngoFilter}`
    : activeSpecies === 'gatos'
    ? 'Gatos para Adoção Responsável'
    : activeSpecies === 'filhotes'
    ? 'Filhotes para Adoção Responsável'
    : activeSpecies === 'idosinhos'
    ? 'Idosinhos para Adoção Responsável'
    : activeSpecies === 'todos'
    ? 'Todos os Pets para Adoção'
    : 'Cães para Adoção Responsável';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveSpecies('todos');
    setSelectedSize('Todos');
    setSelectedTemperament('Todos');
    setMaxDistanceKm(30);
    onSetShowFavoritesOnly(false);
    onClearNgoFilter();
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 pt-5 space-y-6">
      {/* Search Bar & Filters */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline">
              <span className="material-symbols-outlined text-xl">search</span>
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar nome, porte, bairro ou personalidade..."
              className="w-full h-[52px] pl-11 pr-10 bg-surface-container-lowest text-on-surface placeholder:text-outline rounded-2xl border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm shadow-xs outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute inset-y-0 right-2 flex items-center px-2 text-outline hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowAdvancedFilters((prev) => !prev)}
            aria-label="Abrir filtros avançados"
            className={`h-[52px] w-[52px] flex items-center justify-center rounded-2xl border shadow-xs active:scale-95 transition-all cursor-pointer ${
              showAdvancedFilters
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-lowest hover:bg-surface-container border-outline-variant/50 text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-2xl">tune</span>
          </button>
        </div>

        {/* Species Tabs Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {speciesTabs.map((tab) => {
            const isActive = !showFavoritesOnly && !ngoFilter && activeSpecies === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onSetShowFavoritesOnly(false);
                  onClearNgoFilter();
                  setActiveSpecies(tab.id);
                }}
                className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-primary-container text-on-primary shadow-sm px-5'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container border border-outline-variant/40'
                }`}
              >
                {tab.icon && <span className="material-symbols-outlined text-lg">{tab.icon}</span>}
                <span>{tab.label}</span>
              </button>
            );
          })}

          {favoriteIds.length > 0 && (
            <button
              type="button"
              onClick={() => onSetShowFavoritesOnly(!showFavoritesOnly)}
              className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                showFavoritesOnly
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'bg-surface-container-lowest text-secondary border border-secondary/30 hover:bg-secondary-fixed/30'
              }`}
            >
              <span className="material-symbols-outlined fill-icon text-base">favorite</span>
              <span>Favoritos ({favoriteIds.length})</span>
            </button>
          )}
        </div>

        {/* Secondary Trait & Distance Filter Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 flex-wrap">
          <span className="text-xs text-outline uppercase tracking-wider font-bold flex items-center gap-1 pr-1">
            <span className="material-symbols-outlined text-base">filter_alt</span> Filtros:
          </span>

          <button
            type="button"
            onClick={() => {
              const nextIndex = (sizeOptions.indexOf(selectedSize) + 1) % sizeOptions.length;
              setSelectedSize(sizeOptions[nextIndex]);
            }}
            className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              selectedSize !== 'Todos'
                ? 'bg-primary-fixed text-on-primary-fixed-variant'
                : 'bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 text-on-surface-variant'
            }`}
          >
            <span>Porte: {selectedSize}</span>
            {selectedSize !== 'Todos' && (
              <span
                className="material-symbols-outlined text-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize('Todos');
                }}
              >
                close
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              const nextIndex =
                (temperamentOptions.indexOf(selectedTemperament) + 1) % temperamentOptions.length;
              setSelectedTemperament(temperamentOptions[nextIndex]);
            }}
            className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              selectedTemperament !== 'Todos'
                ? 'bg-primary-fixed text-on-primary-fixed-variant'
                : 'bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 text-on-surface-variant'
            }`}
          >
            <span>
              {selectedTemperament === 'Todos' ? 'Temperamento' : selectedTemperament}
            </span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const nextIdx = (distanceOptions.indexOf(maxDistanceKm) + 1) % distanceOptions.length;
              setMaxDistanceKm(distanceOptions[nextIdx]);
            }}
            className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 text-on-surface-variant text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">near_me</span>
            <span className="tabular-nums">Até {maxDistanceKm} km</span>
          </button>

          {ngoFilter && (
            <button
              type="button"
              onClick={onClearNgoFilter}
              className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>ONG: {ngoFilter}</span>
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
        </div>

        {/* Expandable Advanced Filter Panel */}
        {showAdvancedFilters && (
          <div className="p-4 rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-on-surface-variant block">Porte</span>
              <div className="flex flex-wrap gap-1.5">
                {sizeOptions.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      selectedSize === size
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-on-surface-variant block">Temperamento</span>
              <div className="flex flex-wrap gap-1.5">
                {temperamentOptions.map((temp) => (
                  <button
                    key={temp}
                    type="button"
                    onClick={() => setSelectedTemperament(temp)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      selectedTemperament === temp
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    {temp}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-on-surface-variant">Distância máxima</span>
                <span className="text-xs font-bold text-primary tabular-nums">{maxDistanceKm} km</span>
              </div>
              <input
                type="range"
                min={3}
                max={30}
                step={1}
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>
          </div>
        )}
      </section>

      {/* Warm Prompt Banner: Readiness Quiz */}
      <section className="bg-gradient-to-r from-primary-fixed/60 via-surface-container-low to-secondary-fixed/40 p-4 md:p-5 rounded-3xl border border-outline-variant/30 flex items-center justify-between gap-4 shadow-xs">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <span className="material-symbols-outlined text-2xl">quiz</span>
          </div>
          <div>
            <h2 className="text-lg text-on-surface font-bold leading-tight">
              Dúvidas se está pronto?
            </h2>
            <p className="text-sm text-on-surface-variant mt-0.5">
              Faça o teste de prontidão e encontre a compatibilidade ideal antes de enviar sua
              proposta.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('readiness')}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-lowest hover:bg-primary-fixed text-primary text-xs font-bold border border-outline-variant/40 transition-colors shadow-xs whitespace-nowrap cursor-pointer"
        >
          <span>Fazer Teste</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
      </section>

      {/* Section Header Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div>
          <h1 className="text-2xl text-on-surface font-bold tracking-tight">{sectionHeading}</h1>
          <p className="text-sm text-outline tabular-nums">
            Encontrados {filteredPets.length}{' '}
            {filteredPets.length === 1 ? 'aumigo carinhoso próximo' : 'aumigos carinhosos próximos'}{' '}
            de você
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
          <span className="material-symbols-outlined fill-icon text-base text-primary">verified</span>
          <span>ONGs Verificadas</span>
        </div>
      </div>

      {/* Pet Grid Showcase */}
      {filteredPets.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-10 text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-primary-fixed/50 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">pets</span>
          </div>
          <h3 className="text-lg font-bold text-on-surface">
            Nenhum aumigo encontrado com esses filtros
          </h3>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto">
            Tente ampliar a distância ou limpar os filtros ativos para conhecer outros pets
            aguardando um lar.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPets.map((pet) => {
            const isFav = favoriteIds.includes(pet.id);
            return (
              <article
                key={pet.id}
                className="group bg-surface-container-lowest border border-outline-variant/40 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() => onSelectPet(pet.id)}
                    className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-surface-container cursor-pointer"
                  >
                    <SmartImage
                      src={pet.image}
                      alt={`${pet.name} — ${pet.species === 'gato' ? 'Gato' : 'Cachorro'} para adoção`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      fallbackLabel={pet.name}
                    />
                    <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-primary font-bold flex items-center gap-1.5 shadow-xs">
                      <span className="material-symbols-outlined fill-icon text-[13px]">
                        check_circle
                      </span>
                      <span>Disponível para adoção</span>
                    </div>

                    <button
                      type="button"
                      aria-label={isFav ? `Remover ${pet.name} dos favoritos` : `Favoritar ${pet.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(pet.id);
                      }}
                      className={`absolute top-3 right-3 w-11 h-11 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center shadow-md active:scale-90 transition-all cursor-pointer ${
                        isFav ? 'text-secondary' : 'text-outline hover:text-secondary'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-xl ${isFav ? 'fill-icon' : ''}`}>
                        favorite
                      </span>
                    </button>

                    <div className="absolute bottom-3 left-3 bg-surface-container-lowest/95 backdrop-blur-sm px-2.5 py-1 rounded-xl text-[11px] text-on-surface-variant flex items-center gap-1.5 shadow-xs">
                      <span className="material-symbols-outlined text-primary text-base">
                        {pet.ngoIcon}
                      </span>
                      <span className="font-semibold">{pet.ngoName}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectPet(pet.id)}
                          className="text-xl font-bold text-on-surface hover:text-primary transition-colors cursor-pointer text-left"
                        >
                          {pet.name}
                        </button>
                        <p className="text-sm text-outline flex items-center gap-1 mt-0.5 tabular-nums">
                          <span className="material-symbols-outlined text-base">location_on</span>
                          <span>
                            {pet.location} · {pet.distanceKm.toFixed(1)} km
                          </span>
                        </p>
                      </div>
                      <span className="text-xs font-bold text-on-surface-variant whitespace-nowrap tabular-nums">
                        {pet.ageLabel}
                      </span>
                    </div>

                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {pet.badges.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectPet(pet.id)}
                    className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>Quero Conhecer / Adotar</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Vetted Safe Adoption Journey Card */}
      <section className="mt-8 bg-surface-container-lowest rounded-3xl border border-outline-variant/30 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs text-primary font-bold tracking-wider uppercase">
              Como funciona o Aumigo
            </span>
            <h2 className="text-xl font-bold text-on-surface">
              Adote com segurança e afeto em 3 passos
            </h2>
            <p className="text-sm text-on-surface-variant max-w-xl">
              Nosso protocolo protege o animal e a família: análise de perfil, entrevista acolhedora
              com a ONG e período de adaptação com suporte veterinário parceiro.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="flex items-center gap-2 bg-surface-container-low hover:bg-primary-fixed/40 px-4 py-2.5 rounded-2xl border border-outline-variant/20 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-xl">
                assignment_turned_in
              </span>
              <span className="text-sm text-on-surface font-semibold">1. Proposta</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="flex items-center gap-2 bg-surface-container-low hover:bg-primary-fixed/40 px-4 py-2.5 rounded-2xl border border-outline-variant/20 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-xl">handshake</span>
              <span className="text-sm text-on-surface font-semibold">2. Entrevista</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="flex items-center gap-2 bg-surface-container-low hover:bg-primary-fixed/40 px-4 py-2.5 rounded-2xl border border-outline-variant/20 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-xl">home</span>
              <span className="text-sm text-on-surface font-semibold">3. Boas-vindas</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
