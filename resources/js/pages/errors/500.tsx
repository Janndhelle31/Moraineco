import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

export default function ServerError() {
    return (
        <AppLayout>
            <Head title="Server Error" />

            <div className="flex-1 flex items-center justify-center p-4 pt-6 md:p-8">
                <div className="text-center max-w-md">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-red-100 rounded-full">
                            <AlertTriangle className="h-16 w-16 text-red-600" />
                        </div>
                    </div>
                    
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">500</h1>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Server Error</h2>
                    
                    <p className="text-gray-600 mb-8">
                        Something went wrong on our servers. We're working to fix the issue.
                    </p>
                    
                    <div className="flex justify-center space-x-4">
                        <Button asChild>
                            <Link href="/dashboard">
                                <Home className="mr-2 h-4 w-4" />
                                Go to Dashboard
                            </Link>
                        </Button>
                        <Button variant="outline" onClick={() => window.location.reload()}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Try Again
                        </Button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}