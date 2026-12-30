import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="wrap grid min-h-dvh content-center justify-items-start gap-5">
        <h1 className="h-section">Algo não carregou como deveria.</h1>
        <p className="text-soft">Recarregue a página para tentar de novo.</p>
        <button type="button" className="btn btn-primary" onClick={() => location.reload()}>Recarregar</button>
      </main>
    );
  }
}
