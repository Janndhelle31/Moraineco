import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Database, Download, ShieldAlert } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Backup & Recovery', href: '/settings/backup' }];

export default function BackupSettings() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Database Backup" />
            <SettingsLayout>
                <div className="space-y-8">
                    <HeadingSmall 
                        title="Database Management" 
                        description="Since this is an offline system, please backup your data regularly to an external drive." 
                    />

                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:bg-amber-950/20 dark:border-amber-900">
                        <div className="flex items-center gap-3 text-amber-800 dark:text-amber-400">
                            <ShieldAlert className="h-5 w-5" />
                            <p className="text-sm font-medium">No Cloud Sync Active</p>
                        </div>
                        <p className="mt-2 text-xs text-amber-700/80 dark:text-amber-400/70">
                            Data is stored locally on this machine. If the hardware fails without a backup, all calibration records will be lost.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between rounded-md border p-4">
                            <div className="flex items-center gap-4">
                                <Database className="h-8 w-8 text-muted-foreground" />
                                <div>
                                    <p className="font-medium">Full System Export</p>
                                    <p className="text-xs text-muted-foreground">Download all jobs, tools, and customer data as a .sql file.</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Export
                            </Button>
                        </div>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}