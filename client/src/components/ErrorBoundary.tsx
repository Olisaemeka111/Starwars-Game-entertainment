import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ResourceManager } from '../lib/performance';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Game Error Boundary caught an error:', error, errorInfo);
    
    this.setState({
      error,
      errorInfo
    });

    // Log error to external service in production
    if (process.env.NODE_ENV === 'production') {
      this.logErrorToService(error, errorInfo);
    }

    // Cleanup resources
    ResourceManager.cleanupAll();
  }

  private logErrorToService = (error: Error, errorInfo: ErrorInfo) => {
    // In a real application, you would send this to an error tracking service
    // like Sentry, LogRocket, or Azure Application Insights
    const errorData = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    // Example: Send to Azure Application Insights
    // appInsights.trackException({ exception: error, properties: errorData });
    
    console.log('Error logged:', errorData);
  };

  private handleRetry = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
    window.location.reload();
  };

  private handleReportBug = () => {
    const errorData = {
      error: this.state.error?.message,
      stack: this.state.error?.stack,
      componentStack: this.state.errorInfo?.componentStack,
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    // In a real application, you would open a bug report form or send to support
    const bugReportUrl = `mailto:support@example.com?subject=Game Error Report&body=${encodeURIComponent(JSON.stringify(errorData, null, 2))}`;
    window.open(bugReportUrl);
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <h1 className="text-6xl font-bold mb-4 text-red-500">GAME ERROR</h1>
              <h2 className="text-2xl mb-4 text-yellow-400">Something went wrong</h2>
              <div className="w-32 h-1 bg-red-500 mx-auto"></div>
            </div>

            <div className="mb-8 text-left bg-gray-900 p-4 rounded-lg">
              <h3 className="text-lg font-bold mb-2 text-red-300">Error Details:</h3>
              <p className="text-sm text-gray-300 mb-2">
                <strong>Message:</strong> {this.state.error?.message || 'Unknown error'}
              </p>
              {process.env.NODE_ENV === 'development' && (
                <details className="text-xs text-gray-400">
                  <summary className="cursor-pointer text-yellow-400 mb-2">Stack Trace</summary>
                  <pre className="whitespace-pre-wrap bg-black p-2 rounded overflow-auto max-h-40">
                    {this.state.error?.stack}
                  </pre>
                </details>
              )}
            </div>

            <div className="space-y-4">
              <button
                onClick={this.handleRetry}
                className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded text-xl transition-all duration-300"
              >
                RESTART GAME
              </button>
              
              <button
                onClick={this.handleReportBug}
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded text-xl transition-all duration-300"
              >
                REPORT BUG
              </button>
              
              <button
                onClick={() => window.location.href = '/'}
                className="block w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded text-xl transition-all duration-300"
              >
                MAIN MENU
              </button>
            </div>

            <div className="mt-8 text-sm text-gray-400">
              <p>If this problem persists, please contact support.</p>
              <p>Error ID: {Date.now().toString(36)}</p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
