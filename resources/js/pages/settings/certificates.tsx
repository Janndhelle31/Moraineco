import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { Head } from '@inertiajs/react';

export default function CertificateSettings() {
    return (
        <AppLayout breadcrumbs={[{ title: 'Certificates', href: '/settings/certificates' }]}>
            <Head title="Certificate Templates" />
            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall 
                        title="Certificate Defaults" 
                        description="Configure how your calibration certificates are generated." 
                    />

                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <Label>Default Validity Period</Label>
                            <Select defaultValue="12">
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Select interval" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="6">6 Months</SelectItem>
                                    <SelectItem value="12">1 Year</SelectItem>
                                    <SelectItem value="24">2 Years</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className="text-[10px] text-muted-foreground">Standard interval for most equipment unless specified by customer.</p>
                        </div>

                        <div className="grid gap-2">
                            <Label>Digital Signature (Authorized Signatory)</Label>
                            <div className="flex h-32 w-full items-center justify-center rounded-md border-2 border-dashed border-muted-foreground/25">
                                <Button variant="ghost" size="sm">Upload Signature PNG</Button>
                            </div>
                        </div>

                        <Button className="w-fit">Save Template Settings</Button>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}