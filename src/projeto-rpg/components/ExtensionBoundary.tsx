import { Component, type ReactNode } from 'react';

export function extensionEnabled(id: string, predicate: ((context: unknown) => boolean) | undefined, context: unknown): boolean {
  try {
    return predicate ? predicate(context) : true;
  } catch (error) {
    console.error('Tidy extension predicate failed:', id, error);
    return false;
  }
}

export function invokeExtension(id: string, callback: (context: unknown) => void, context: unknown, onError?: (message: string) => void): void {
  const report = (error: unknown) => {
    console.error('Tidy extension action failed:', id, error);
    onError?.(error instanceof Error ? error.message : String(error));
  };
  try {
    Promise.resolve(callback(context)).catch(report);
  } catch (error) {
    report(error);
  }
}

interface BoundaryProps {
  id: string;
  children: ReactNode;
}

class ExtensionBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown): void {
    console.error('Tidy extension rendering failed:', this.props.id, error);
  }

  render(): ReactNode {
    return this.state.failed
      ? <p role="alert" className="color-text-lighter">Não foi possível carregar esta extensão.</p>
      : this.props.children;
  }
}

function ExtensionContent({ render, context }: { render?: (context: unknown) => unknown; context: unknown }) {
  return <>{(render?.(context) as ReactNode) ?? null}</>;
}

export function SafeExtension({ id, render, context }: { id: string; render?: (context: unknown) => unknown; context: unknown }) {
  return <ExtensionBoundary key={id} id={id}><ExtensionContent render={render} context={context} /></ExtensionBoundary>;
}
