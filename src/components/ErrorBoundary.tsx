import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Ocorreu um erro inesperado na aplicação.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage =
        'Encontramos um contratempo ao sincronizar seus dados. Tente recarregar a página.';
      if (this.state.message.includes('Quota exceeded')) {
        friendlyMessage =
          'A cota gratuita diária do Firestore foi atingida hoje. Ela será reiniciada amanhã.';
      } else if (this.state.message.includes('Missing or insufficient permissions')) {
        friendlyMessage =
          'Você não possui permissão para realizar esta ação. Verifique se está conectado com sua conta Google verificada.';
      }

      return (
        <div className="min-h-screen bg-background text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-6 text-center shadow-lg space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-error-container text-on-error-container flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">error_outline</span>
            </div>
            <h1 className="text-xl font-bold text-on-surface">Ops! Algo deu errado</h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">{friendlyMessage}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Recarregar aplicativo
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
