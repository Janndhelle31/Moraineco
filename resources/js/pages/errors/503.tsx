import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Wrench, RefreshCw } from 'lucide-react';

export default function Maintenance() {
    return (
        <AppLayout>
            <Head title="Maintenance Mode" />

            <div className="flex-1 flex items-center justify-center p-4 pt-6 md:p-8">
                <div className="text-center max-w-md">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-yellow-100 rounded-full">
                            <Wrench className="h-16 w-16 text-yellow-600" />
                        </div>
                    </div>
                    
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">503</h1>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Under Maintenance</h2>
                    
                    <p className="text-gray-600 mb-8">
                        We're currently performing scheduled maintenance. We'll be back shortly.
                    </p>
                    
                    <Button variant="outline" onClick={() => window.location.reload()}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Check Again
                    </Button>
                </div>
            </div>
        </AppLayout>
    );
}