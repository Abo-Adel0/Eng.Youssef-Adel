import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="error-screen">
        <div className="brand-box">YA</div>
        <h1>Something went wrong.</h1>
        <p>Please refresh the page to continue.</p>
        <button type="button" onClick={() => window.location.reload()}>Reload portfolio</button>
      </main>
    );
  }
}
