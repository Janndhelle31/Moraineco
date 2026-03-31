import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { CloudOff, RefreshCw, WifiOff } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Offline Sync', href: '/settings/sync' }
];

export default function OfflineSync() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Offline Sync" />
            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall 
                        title="Synchronization" 
                        description="Manage data transfer between this local station and the central server." 
                    />

                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                            <WifiOff className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold">Offline Mode Active</h3>
                        <p className="mb-6 mt-2 max-w-sm text-sm text-muted-foreground">
                            This system is currently running in standalone mode. Data synchronization with the Moraineco cloud is not configured for this station.
                        </p>
                        <Button variant="outline" disabled className="gap-2">
                            <RefreshCw className="h-4 w-4" />
                            Check for Connection
                        </Button>
                    </div>

                    <div className="grid gap-4 rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                            <CloudOff className="h-5 w-5 text-amber-500" />
                            <div>
                                <p className="text-sm font-medium">Local Data Only</p>
                                <p className="text-xs text-muted-foreground">
                                    All calibration records are stored safely on this local machine.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}