import React, { useState } from 'react';
import { ScreenRoute } from '../types';

interface LoginScreenProps {
  onNavigate: (route: ScreenRoute) => void;
  onGoogleSignIn: () => Promise<void>;
  onLoginSuccess: (email?: string) => void;
  onShowToast: (message: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigate,
  onGoogleSignIn,
  onLoginSuccess,
  onShowToast,
}) => {
  const [email, setEmail] = useState('mariana.lima@email.com');
  const [password, setPassword] = useState('aumigo2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showNgoPortalInfo, setShowNgoPortalInfo] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleClick = async () => {
    setIsLoading(true);
    try {
      await onGoogleSignIn();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      onShowToast('Preencha seu e-mail e senha para entrar.');
      return;
    }
    onShowToast('Use "Google" acima para autenticação segura na nuvem ou navegue no modo local.');
    onLoginSuccess(email.trim());
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col justify-center items-center p-0 sm:p-6">
      <div className="w-full max-w-md min-h-screen sm:min-h-0 flex flex-col bg-surface-container-lowest shadow-xl sm:border sm:border-outline-variant/30 sm:rounded-3xl relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute -top-16 -right-16 w-52 h-52 bg-primary-fixed/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-48 -left-20 w-44 h-44 bg-secondary-fixed/40 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <header className="w-full px-6 pt-6 pb-2 flex items-center justify-between relative z-10">
          <button
            type="button"
            onClick={() => onNavigate('splash')}
            aria-label="Voltar"
            className="w-11 h-11 rounded-full bg-surface-container-low border border-outline-variant/40 flex items-center justify-center text-on-surface active:scale-95 hover:bg-surface-container transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
              <span className="material-symbols-outlined fill-icon text-[20px]">pets</span>
            </div>
            <span className="text-2xl font-extrabold text-primary tracking-tight">Aumigo</span>
          </div>

          <div className="w-11 h-11 opacity-0 pointer-events-none" />
        </header>

        <main className="flex-1 px-6 pt-4 pb-8 flex flex-col justify-start relative z-10">
          <div className="mt-2 mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant text-xs font-bold mb-3">
              <span className="material-symbols-outlined fill-icon text-[14px]">favorite</span>
              <span>Adote Amor</span>
            </div>
            <h1 className="text-[28px] leading-tight text-on-surface tracking-tight font-extrabold">
              Bem-vindo de volta!
            </h1>
            <p className="text-base text-on-surface-variant mt-2 leading-relaxed">
              Entre para acompanhar seus processos de adoção e ver novos aumigos.
            </p>
          </div>

          {/* Quick Social Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleClick}
              className="h-12 px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/60 shadow-xs hover:border-primary-container text-on-surface text-sm font-semibold flex items-center justify-center gap-2.5 active:scale-95 transition-all cursor-pointer disabled:opacity-60"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  fill="#EA4335"
                />
              </svg>
              <span>{isLoading ? 'Conectando...' : 'Google'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onShowToast('A autenticação na nuvem está configurada com Google. Use o botão Google!');
              }}
              className="h-12 px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/60 shadow-xs hover:border-primary-container text-on-surface text-sm font-semibold flex items-center justify-center gap-2.5 active:scale-95 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current text-on-surface" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.64 1.35-.57.65-1.06 1.71-.93 2.72 1 .08 2.03-.51 2.65-1.22z" />
              </svg>
              <span>Apple</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="w-full border-t border-outline-variant/40" />
            <span className="absolute bg-surface-container-lowest px-4 text-sm text-outline">
              ou entre com e-mail
            </span>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="login-email">
                E-mail cadastrado
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-outline absolute left-4 pointer-events-none text-[22px]">
                  mail
                </span>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com.br"
                  className="w-full h-[52px] pl-12 pr-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/60 text-on-surface text-base placeholder:text-outline/70 focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="login-password">
                Senha
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-outline absolute left-4 pointer-events-none text-[22px]">
                  lock
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha de acesso"
                  className="w-full h-[52px] pl-12 pr-12 rounded-2xl bg-surface-container-lowest border border-outline-variant/60 text-on-surface text-base placeholder:text-outline/70 focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Alternar visibilidade da senha"
                  className="absolute right-3.5 p-1 rounded-full text-outline hover:text-on-surface transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-primary border-outline-variant/80 focus:ring-primary/30"
                />
                <span className="text-sm text-on-surface-variant">Lembrar de mim</span>
              </label>
              <button
                type="button"
                onClick={() =>
                  onShowToast(`Link de redefinição enviado para ${email || 'seu e-mail'}.`)
                }
                className="text-sm font-semibold text-primary hover:text-primary-container transition-colors cursor-pointer"
              >
                Esqueceu a senha?
              </button>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full h-[54px] rounded-full bg-primary-container hover:bg-primary text-on-primary text-base font-bold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Entrar na minha conta</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </div>
          </form>

          {/* NGO Partner Box */}
          <div className="mt-6 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/40">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed/80 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined fill-icon text-[20px]">
                  volunteer_activism
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-on-surface">
                  É uma ONG ou protetor parceiro?
                </p>
                <button
                  type="button"
                  onClick={() => setShowNgoPortalInfo((prev) => !prev)}
                  className="text-sm text-primary font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Acesse o Portal de ONGs</span>
                  <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </button>
              </div>
            </div>
            {showNgoPortalInfo && (
              <p className="mt-3 pt-3 border-t border-outline-variant/30 text-xs text-on-surface-variant leading-relaxed">
                ONGs verificadas gerenciam entrevistas, vacinas e termos diretamente pelo painel
                parceiro Aumigo. Entre em contato pelo e-mail parcerias@aumigo.org.br para credenciar
                seu abrigo.
              </p>
            )}
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-on-surface-variant">
              Ainda não faz parte?
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="font-bold text-secondary hover:text-on-secondary-container transition-colors ml-1.5 cursor-pointer"
              >
                Criar uma conta
              </button>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

interface RegisterScreenProps {
  onNavigate: (route: ScreenRoute) => void;
  onGoogleSignIn: () => Promise<void>;
  onRegisterSuccess: (data: { name: string; email: string; phone: string }) => void;
  onShowToast: (message: string) => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onNavigate,
  onGoogleSignIn,
  onRegisterSuccess,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [receiveTips, setReceiveTips] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const hasValidLength = password.length >= 8;

  const handleGoogleClick = async () => {
    setIsLoading(true);
    try {
      await onGoogleSignIn();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !hasValidLength) {
      onShowToast('Preencha todos os campos e crie uma senha com 8+ caracteres.');
      return;
    }
    if (!acceptedTerms) {
      onShowToast('Aceite os Termos de Uso e Política de Adoção Responsável.');
      return;
    }
    onRegisterSuccess({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col justify-center items-center p-0 sm:p-6">
      <main className="w-full max-w-md min-h-screen sm:min-h-0 flex flex-col px-6 py-6 sm:px-8 bg-surface-container-lowest sm:border sm:border-outline-variant/30 sm:rounded-3xl shadow-xl">
        <header className="flex items-center justify-between pt-2 pb-4">
          <button
            type="button"
            onClick={() => onNavigate('splash')}
            aria-label="Voltar"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-low border border-outline-variant/40 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/40">
            <span className="material-symbols-outlined fill-icon text-primary text-lg">pets</span>
            <span className="text-sm text-primary tracking-tight font-bold">Aumigo</span>
          </div>

          <div className="w-10 h-10" />
        </header>

        <section className="mt-2 mb-6">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold mb-3">
            <span className="material-symbols-outlined fill-icon text-xs">favorite</span>
            <span>Adote Amor</span>
          </div>
          <h1 className="text-[28px] leading-tight font-extrabold text-on-surface tracking-tight">
            Crie sua conta
          </h1>
          <p className="text-base text-on-surface-variant mt-2 leading-relaxed">
            Junte-se a nós para transformar vidas e encontrar o seu novo aumigo.
          </p>
        </section>

        <section className="space-y-3 mb-5">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleGoogleClick}
            className="w-full h-12 px-5 bg-surface-container-lowest border border-outline-variant/50 rounded-2xl flex items-center justify-center gap-3 text-on-surface text-sm font-semibold shadow-xs hover:border-primary-container transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            <span>{isLoading ? 'Conectando com Google...' : 'Continuar com Google'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onShowToast('A autenticação na nuvem está configurada com Google. Use "Continuar com Google"!')
            }
            className="w-full h-12 px-5 bg-surface-container-lowest border border-outline-variant/50 rounded-2xl flex items-center justify-center gap-3 text-on-surface text-sm font-semibold shadow-xs hover:border-primary-container transition-all active:scale-[0.99] cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current text-on-surface" viewBox="0 0 170 170" aria-hidden="true">
              <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.81-11.94-14.3-5.77-8.79-10.37-18.77-13.82-29.93-3.46-11.16-5.19-21.78-5.19-31.86 0-14.53 3.65-26.68 10.96-36.46 7.3-9.78 16.71-14.78 28.22-15 4.91 0 10.4 1.25 16.48 3.75 6.08 2.5 10.23 3.8 12.44 3.91 1.95 0 6.33-1.47 13.13-4.41 6.8-2.94 12.87-4.25 18.23-3.92 13.9.76 24.62 5.68 32.16 14.75-12.28 7.4-18.3 17.61-18.06 30.64.22 10.22 4.13 18.75 11.74 25.59 7.61 6.84 16.52 10.65 26.74 11.41-2.28 7.39-5.16 14.52-8.63 21.39zM119.22 31.09c0-6.85 2.5-13.43 7.5-19.74 5-6.31 11.36-10.44 19.08-12.4 1.09 5.87.6 11.96-1.47 18.27-2.07 6.31-5.65 11.85-10.74 16.63-4.78 4.46-9.95 7.18-15.52 8.16-.33-1.63-.5-3.08-.5-4.35 0-2.17.55-4.36 1.65-6.57z" />
            </svg>
            <span>Continuar com Apple</span>
          </button>
        </section>

        <div className="relative flex items-center justify-center my-3 w-full">
          <div className="flex-1 border-t border-outline-variant/40" />
          <span className="bg-surface-container-lowest px-4 text-sm text-on-surface-variant font-medium">
            ou cadastre com seu e-mail
          </span>
          <div className="flex-1 border-t border-outline-variant/40" />
        </div>

        <form className="space-y-4 mt-3" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-on-surface" htmlFor="reg-name">
              Nome completo
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline text-xl pointer-events-none">
                person
              </span>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Maria Clara Silva"
                className="w-full h-12 pl-12 pr-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl text-on-surface text-base placeholder:text-outline/70 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-on-surface" htmlFor="reg-email">
              E-mail
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline text-xl pointer-events-none">
                mail
              </span>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                className="w-full h-12 pl-12 pr-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl text-on-surface text-base placeholder:text-outline/70 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="reg-phone">
                Telefone / WhatsApp
              </label>
              <span className="text-xs text-primary flex items-center gap-0.5 font-semibold">
                <span className="material-symbols-outlined text-xs">info</span>
                Contato para adoção
              </span>
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline text-xl pointer-events-none">
                call
              </span>
              <input
                id="reg-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 98765-4321"
                className="w-full h-12 pl-12 pr-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl text-on-surface text-base placeholder:text-outline/70 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-on-surface" htmlFor="reg-password">
              Senha
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline text-xl pointer-events-none">
                lock
              </span>
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Crie uma senha segura"
                className="w-full h-12 pl-12 pr-12 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl text-on-surface text-base placeholder:text-outline/70 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Alternar visibilidade da senha"
                className="absolute right-4 text-outline hover:text-on-surface transition-colors p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
            <p
              className={`text-xs flex items-center gap-1.5 pt-1 pl-1 ${
                hasValidLength ? 'text-primary font-semibold' : 'text-outline'
              }`}
            >
              <span className="material-symbols-outlined text-sm">check_circle</span>
              Mínimo de 8 caracteres com letras e números
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary/30"
              />
              <span className="text-sm text-on-surface-variant leading-snug">
                Concordo com os{' '}
                <span className="text-primary font-semibold">Termos de Uso</span> e a{' '}
                <span className="text-primary font-semibold">
                  Política de Privacidade de Adoção Responsável
                </span>
                .
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={receiveTips}
                onChange={(e) => setReceiveTips(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary/30"
              />
              <span className="text-sm text-on-surface-variant leading-snug">
                Desejo receber dicas sobre cuidados, saúde animal e novos pets disponíveis para
                adoção.
              </span>
            </label>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full h-14 bg-primary-container hover:bg-primary text-on-primary text-base font-bold rounded-full shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Criar minha conta</span>
              <span className="material-symbols-outlined text-xl">pets</span>
            </button>
          </div>
        </form>

        <div className="my-5 p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center gap-2 text-center">
          <span className="material-symbols-outlined text-primary text-base">verified_user</span>
          <span className="text-xs font-semibold text-on-surface-variant">
            Seus dados estão protegidos • Plataforma 100% gratuita
          </span>
        </div>

        <footer className="pb-2 text-center">
          <p className="text-sm text-on-surface-variant">
            Já tem uma conta?
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="text-primary hover:text-primary-container font-bold underline decoration-primary/40 underline-offset-4 transition-colors ml-1.5 cursor-pointer"
            >
              Entrar
            </button>
          </p>
        </footer>
      </main>
    </div>
  );
};
