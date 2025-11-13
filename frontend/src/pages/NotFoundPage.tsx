import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-red-100 dark:bg-red-900 rounded-full p-4 mb-4 w-fit">
                        <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
                    </div>
                    <CardTitle className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                        404
                    </CardTitle>
                    <CardDescription className="text-lg">
                        Page Not Found
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-slate-600 dark:text-slate-400">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                    
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                        <Button asChild>
                            <Link to="/dashboard" className="flex items-center gap-2">
                                <Home className="h-4 w-4" />
                                Go to Dashboard
                            </Link>
                        </Button>
                        
                        <Button variant="outline" onClick={() => window.history.back()}>
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Go Back
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};