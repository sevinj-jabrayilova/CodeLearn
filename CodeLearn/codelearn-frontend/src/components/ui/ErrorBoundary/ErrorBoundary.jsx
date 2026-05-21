import { Component } from 'react';
import Button from '../Button';
import './ErrorBoundary.css';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, info);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-boundary__content">
            <span className="error-boundary__emoji" aria-hidden="true">😵</span>
            <h1>Something went wrong</h1>
            <p>We hit an unexpected error. Try refreshing the page.</p>
            {import.meta.env.DEV && this.state.error && (
              <pre className="error-boundary__details">{this.state.error.message}</pre>
            )}
            <Button onClick={this.handleReset}>Back to home</Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
