import React from 'react';
import { SPLASH_HERO_IMAGE } from '../data/mockData';
import { ScreenRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface SplashScreenProps {
  isDark: boolean;
  onSetTheme: (dark: boolean) => void;
  onNavigate: (route: ScreenRoute) => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  isDark,
  onSetTheme,
  onNavigate,
}) => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-background text-on-surface flex justify-center items-center p-0 sm:p-6 transition-colors">
      <main className="relative w-full max-w-[440px] min-h-screen sm:min-h-[820px] bg-[#FAF9F5] dark:bg-surface-container-lowest sm:rounded-[44px] shadow-2xl overflow-hidden flex flex-col justify-between border-0 sm:border sm:border-outline-variant/30 px-7 py-6">
        {/* Soft Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-80 pointer-events-none bg-[radial-gradient(circle_at_50%_28%,rgba(199,237,191,0.45)_0%,transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_28%,rgba(74,107,71,0.28)_0%,transparent_72%)]"
        />

        {/* Top Segmented Theme Switch */}
        <header className="relative z-10 flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => onNavigate('adopt')}
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Explorar catálogo
          </button>

          <div className="inline-flex items-center p-1 bg-surface-container-high/80 backdrop-blur-md rounded-full border border-outline-variant/40 text-xs">
            <button
              type="button"
              onClick={() => onSetTheme(false)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                !isDark
                  ? 'bg-surface-container-lowest text-on-surface font-semibold shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined fill-icon text-[15px] text-amber-500">
                light_mode
              </span>
              <span>Claro</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTheme(true)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                isDark
                  ? 'bg-surface-container-lowest text-on-surface font-semibold shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined fill-icon text-[15px] text-primary">
                dark_mode
              </span>
              <span>Escuro</span>
            </button>
          </div>
        </header>

        {/* Hero Image Card + Brand Content */}
        <section className="relative z-10 flex flex-col items-center text-center my-auto py-4">
          <div className="relative w-full max-w-[330px] h-[220px] rounded-[30px] overflow-hidden shadow-[0_12px_28px_-6px_rgba(40,55,30,0.18)] border border-outline-variant/40 bg-surface-container">
            <SmartImage
              src={SPLASH_HERO_IMAGE}
              alt="Cachorro resgatado e gatinho dormindo abraçados juntos em um cobertor aconchegante"
              className="w-full h-full object-cover object-center"
              fallbackLabel="Aumigo — Adote com Amor"
            />
            <div className="absolute bottom-3 right-3 bg-black/65 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 tracking-wider border border-white/20">
              <span className="material-symbols-outlined fill-icon text-rose-400 text-[14px]">
                favorite
              </span>
              <span className="uppercase tracking-widest text-[10px]">Amor Real</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary-fixed border border-primary/15 text-on-primary-fixed-variant text-[11px] font-bold tracking-wider uppercase mb-3">
              <span className="material-symbols-outlined fill-icon text-[15px]">pets</span>
              <span>Adote com Amor</span>
            </div>

            <h1 className="text-[44px] leading-tight font-extrabold text-[#4F8A4B] dark:text-primary tracking-tight">
              Aumigo
            </h1>
            <h2 className="text-[20px] font-bold text-on-surface tracking-tight leading-snug max-w-[280px] mt-1">
              Encontre seu novo melhor amigo
            </h2>
            <p className="text-[13.5px] leading-relaxed text-on-surface-variant max-w-[290px] mt-2">
              Adoção responsável &amp; conexão de corações para transformar vidas.
            </p>

            {/* Trust Markers */}
            <div className="flex items-center justify-center gap-2.5 mt-5 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant text-[11px] font-semibold shadow-xs">
                <span className="material-symbols-outlined fill-icon text-[15px] text-primary">
                  verified
                </span>
                <span>Lares Verificados</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface-variant text-[11px] font-semibold shadow-xs">
                <span className="material-symbols-outlined fill-icon text-[15px] text-amber-600">
                  volunteer_activism
                </span>
                <span>100% Gratuito</span>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Actions */}
        <footer className="relative z-10 flex flex-col items-center space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="w-full h-[56px] bg-[#6DAA68] hover:bg-[#5E9B59] active:scale-[0.98] transition-all duration-150 rounded-full flex items-center justify-center text-zinc-950 font-bold text-[16px] shadow-sm cursor-pointer"
          >
            <span>Criar Conta</span>
            <span className="material-symbols-outlined ml-2 text-xl">arrow_forward</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="w-full h-[56px] bg-surface-container-lowest hover:bg-surface-container-low active:scale-[0.98] transition-all duration-150 rounded-full border border-outline-variant/60 text-on-surface font-semibold text-[15px] shadow-xs flex items-center justify-center cursor-pointer"
          >
            <span>Já tenho uma conta / Entrar</span>
          </button>

          <div className="text-center pt-3">
            <p className="text-xs text-outline">
              Conectando famílias a vidas que transformam.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};
