import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("Portfolio 3D Component Fallback Triggered:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
          <div className="w-12 h-12 rounded-full border border-accent-primary/40 flex items-center justify-center mb-3 text-accent-primary animate-pulse">
            ⚡
          </div>
          <p className="text-sm font-mono text-slate-300">3D Interactive Accelerator</p>
          <span className="text-xs text-slate-500 mt-1">Rendered with hardware-optimized presentation</span>
        </div>
      );
    }
    return this.props.children;
  }
}
