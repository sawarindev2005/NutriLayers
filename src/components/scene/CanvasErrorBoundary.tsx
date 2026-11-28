import { Component, type ReactNode } from 'react';

/**
 * If anything inside the 3D canvas crashes (e.g. the GPU refuses to create a WebGL
 * context), React would normally unmount the whole app. An error boundary catches
 * the error and shows `fallback` instead, so the nutrition data stays usable.
 * (Error boundaries must still be class components in React.)
 */
export class CanvasErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('3D scene failed, showing the table fallback instead:', error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
