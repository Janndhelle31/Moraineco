import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Center Information', href: '/settings/center' }];

export default function CenterInfo() {
    const { data, setData, post, processing } = useForm({
        name: 'Moraineco Calibration Center',
        address: '',
        accreditation_no: '',
        contact_email: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/settings/center');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Center Information" />
            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall 
                        title="Center Identity" 
                        description="This information will appear on all printed calibration certificates." 
                    />
                    
                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">System/Center Name</Label>
                            <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="accreditation">Accreditation Number (e.g., ISO/IEC 17025)</Label>
                            <Input id="accreditation" value={data.accreditation_no} onChange={(e) => setData('accreditation_no', e.target.value)} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="address">Office Address</Label>
                            <Textarea id="address" value={data.address} onChange={(e) => setData('address', e.target.value)} />
                        </div>

                        <Button disabled={processing}>Update Identity</Button>
                    </form>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}