import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

interface ErrorBoundaryProps {
    children: React.ReactNode;
    fallback?: React.ComponentType<{ error: Error; resetError: () => void }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('Error Boundary caught an error:', error, errorInfo);
    }

    resetError = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                const FallbackComponent = this.props.fallback;
                return <FallbackComponent error={this.state.error!} resetError={this.resetError} />;
            }

            return <DefaultErrorFallback error={this.state.error!} resetError={this.resetError} />;
        }

        return this.props.children;
    }
}

interface ErrorFallbackProps {
    error: Error;
    resetError: () => void;
}

const DefaultErrorFallback: React.FC<ErrorFallbackProps> = ({ error, resetError }) => {
    const handleReload = () => {
        window.location.reload();
    };

    const goHome = () => {
        window.location.href = '/dashboard';
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-red-100 dark:bg-red-900 rounded-full p-4 mb-4 w-fit">
                        <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        Something went wrong
                    </CardTitle>
                    <CardDescription>
                        An unexpected error occurred. Please try refreshing the page.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {process.env.NODE_ENV === 'development' && (
                        <div className="text-left p-3 bg-slate-100 dark:bg-slate-800 rounded text-sm font-mono">
                            <p className="text-red-600 dark:text-red-400 font-semibold mb-2">
                                Error: {error.message}
                            </p>
                            {error.stack && (
                                <pre className="text-slate-600 dark:text-slate-400 overflow-auto text-xs">
                                    {error.stack}
                                </pre>
                            )}
                        </div>
                    )}
                    
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                        <Button onClick={resetError} className="flex items-center gap-2">
                            <RefreshCw className="h-4 w-4" />
                            Try Again
                        </Button>
                        
                        <Button variant="outline" onClick={handleReload}>
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Reload Page
                        </Button>
                        
                        <Button variant="outline" onClick={goHome}>
                            <Home className="h-4 w-4 mr-2" />
                            Go Home
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};