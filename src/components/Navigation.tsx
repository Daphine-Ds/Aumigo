import React from 'react';
import { ScreenRoute } from '../types';

interface DesktopHeaderProps {
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  activeProcessesCount: number;
}

export const DesktopHeader: React.FC<DesktopHeaderProps> = ({
  currentRoute,
  onNavigate,
  favoritesCount,
  onOpenFavorites,
  activeProcessesCount,
}) => {
  const isNavActive = (tab: 'how-it-works' | 'adopt' | 'reviews' | 'processes' | 'profile') => {
    if (tab === 'adopt') {
      return (
        currentRoute === 'adopt' ||
        currentRoute === 'pet-detail' ||
        currentRoute === 'proposal-step-1' ||
        currentRoute === 'proposal-step-2' ||
        currentRoute === 'proposal-step-3'
      );
    }
    if (tab === 'processes') {
      return (
        currentRoute === 'processes' ||
        currentRoute === 'proposal-success' ||
        currentRoute === 'readiness'
      );
    }
    return currentRoute === tab;
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('adopt')}
          className="flex items-center gap-2 text-xl font-extrabold text-primary tracking-tight whitespace-nowrap shrink-0 group cursor-pointer"
        >
          <span className="material-symbols-outlined fill-icon text-primary text-2xl group-hover:rotate-12 transition-transform duration-200">
            pets
          </span>
          <span>Aumigo</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Navegação Principal" className="hidden md:flex items-center gap-7 text-sm font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('how-it-works')}
            className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
              isNavActive('how-it-works')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Início
          </button>
          <button
            type="button"
            onClick={() => onNavigate('adopt')}
            className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
              isNavActive('adopt')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Adotar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
              isNavActive('reviews')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Avaliações
          </button>
          <button
            type="button"
            onClick={() => onNavigate('processes')}
            className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer flex items-center gap-1.5 ${
              isNavActive('processes')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span>Processos</span>
            {activeProcessesCount > 0 && (
              <span className="tabular-nums text-xs font-bold text-secondary">({activeProcessesCount})</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
              isNavActive('profile')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Perfil
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenFavorites}
            className="min-h-[40px] px-4 py-2 rounded-full bg-primary-fixed hover:bg-primary-fixed-dim text-on-primary-fixed-variant text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined fill-icon text-[17px] text-secondary">favorite</span>
            <span>Favoritos</span>
            <span className="tabular-nums">({favoritesCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};

interface BottomNavBarProps {
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
  activeProcessesCount: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentRoute,
  onNavigate,
  activeProcessesCount,
}) => {
  const items: {
    id: 'how-it-works' | 'reviews' | 'adopt' | 'processes' | 'profile';
    label: string;
    icon: string;
  }[] = [
    { id: 'how-it-works', label: 'Início', icon: 'home' },
    { id: 'reviews', label: 'Avaliações', icon: 'star' },
    { id: 'adopt', label: 'Adotar', icon: 'pets' },
    { id: 'processes', label: 'Processos', icon: 'assignment' },
    { id: 'profile', label: 'Perfil', icon: 'person' },
  ];

  const getIsActive = (id: string) => {
    if (id === 'adopt') {
      return (
        currentRoute === 'adopt' ||
        currentRoute === 'pet-detail' ||
        currentRoute === 'proposal-step-1' ||
        currentRoute === 'proposal-step-2' ||
        currentRoute === 'proposal-step-3'
      );
    }
    if (id === 'processes') {
      return (
        currentRoute === 'processes' ||
        currentRoute === 'proposal-success' ||
        currentRoute === 'readiness'
      );
    }
    return currentRoute === id;
  };

  return (
    <nav
      aria-label="Navegação Mobile"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/30 shadow-lg px-2 py-1.5 flex justify-around items-center"
    >
      {items.map((item) => {
        const active = getIsActive(item.id);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`min-h-[44px] flex flex-col items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
              active
                ? 'bg-primary-fixed text-on-primary-fixed-variant rounded-full px-3.5 py-1 shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface px-2.5 py-1'
            }`}
          >
            <div className="relative flex items-center justify-center">
              <span
                className={`material-symbols-outlined text-[21px] ${active ? 'fill-icon' : ''}`}
              >
                {item.icon}
              </span>
              {item.id === 'processes' && activeProcessesCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-secondary text-on-secondary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                  {activeProcessesCount}
                </span>
              )}
            </div>
            <span className={`text-[11px] mt-0.5 whitespace-nowrap ${active ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

interface FooterProps {
  onNavigate: (route: ScreenRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const AppFooter: React.FC<FooterProps> = ({ onNavigate, isDark, onToggleTheme }) => {
  return (
    <footer className="mt-16 bg-surface-container border-t border-outline-variant/40 pb-24 md:pb-10">
      <div className="w-full py-10 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <button
            type="button"
            onClick={() => onNavigate('adopt')}
            className="text-xl font-extrabold text-primary flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined fill-icon text-2xl">pets</span>
            <span>Aumigo</span>
          </button>
          <p className="text-sm text-on-surface-variant text-center md:text-left">
            © 2026 Aumigo (Adote Amor). Todos os direitos reservados. Feito com amor pelos animais.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate('how-it-works')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Como Adotar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('readiness')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Teste de Prontidão
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Avaliações & Histórias
          </button>
          <button
            type="button"
            onClick={() => onNavigate('splash')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Boas-vindas
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/50 text-on-surface hover:border-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
          </button>
        </nav>
      </div>
    </footer>
  );
};
