import React from 'react';

const moduleLoadError = /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css/i;

export default class RouteLoadBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previousProps) {
    if (this.state.failed && previousProps.navigationKey !== this.props.navigationKey) {
      this.setState({ failed: false });
    }
  }

  componentDidCatch(error) {
    if (!moduleLoadError.test(error?.message) || !navigator.onLine) return;
    try {
      // A mesma entrada do histórico sobrevive ao reload, inclusive quando o
      // armazenamento local está bloqueado. Não recarregar em ciclo.
      if (history.state?.routeLoadRetried) return;
      history.replaceState({ ...history.state, routeLoadRetried: true }, '');
      window.location.reload();
    } catch {
      // A página de recuperação também funciona quando a WebView restringe o histórico.
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const { t } = this.props;
    return (
      <main className="container-px mx-auto max-w-xl py-24">
        <h1 className="font-display text-2xl font-medium">{t('routeLoad.title')}</h1>
        <p role="alert" className="mt-3 text-muted-foreground">{t('routeLoad.description')}</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <button type="button" onClick={() => window.location.reload()} className="spectrum-action min-h-12 rounded-full px-5">
            {t('routeLoad.retry')}
          </button>
          <a href="/" className="inline-flex min-h-12 items-center underline">{t('menu.home')}</a>
        </div>
      </main>
    );
  }
}
