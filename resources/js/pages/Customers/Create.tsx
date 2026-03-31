import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { User, Building2, MapPin, Mail, Phone, Info } from 'lucide-react';

// Import reusable components
import PageContainer from '@/components/layouts/create/PageContainer';
import PageHeader from '@/components/layouts/create/PageHeader';
import FormCard from '@/components/layouts/create/FormCard';
import { FormGrid, FormField } from '@/components/layouts/create/FormSection';
import ActionButtons from '@/components/layouts/create/ActionButtons';

export default function CustomersCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        address: '',
        city: '',
        state: '',
        postal_code: '',
        country: 'USA',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/customers');
    };

    return (
        <AppLayout>
            <Head title="Add Customer" />
            
            <PageContainer>
                <PageHeader 
                    title="Add New Customer"
                    subtitle="Create a new client profile for service tracking"
                    backUrl="/customers"
                />

                <form onSubmit={handleSubmit} className="space-y-6 pb-12">
                    {/* Contact Information */}
                    <FormCard 
                        title="Contact Information"
                        icon={<User className="h-5 w-5" />}
                        iconColor="text-primary"
                    >
                        <FormGrid>
                            <FormField label="Full Name" required>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="John Doe"
                                    required
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                        transition-all
                                        duration-200
                                    "
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.name}</p>
                                )}
                            </FormField>

                            <FormField label="Company">
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        <Building2 className="h-4 w-4" />
                                    </div>
                                    <Input
                                        id="company"
                                        value={data.company}
                                        onChange={(e) => setData('company', e.target.value)}
                                        placeholder="Company Name (Optional)"
                                        className="
                                            bg-white 
                                            dark:bg-gray-950 
                                            border-gray-200 
                                            dark:border-gray-800 
                                            text-gray-900 
                                            dark:text-gray-100 
                                            pl-9
                                            w-full
                                        "
                                    />
                                </div>
                            </FormField>

                            <FormField label="Email Address">
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        <Mail className="h-4 w-4" />
                                    </div>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="john@example.com"
                                        className="
                                            bg-white 
                                            dark:bg-gray-950 
                                            border-gray-200 
                                            dark:border-gray-800 
                                            text-gray-900 
                                            dark:text-gray-100 
                                            pl-9
                                            w-full
                                        "
                                    />
                                </div>
                            </FormField>

                            <FormField label="Phone Number">
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        <Phone className="h-4 w-4" />
                                    </div>
                                    <Input
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="(555) 000-0000"
                                        className="
                                            bg-white 
                                            dark:bg-gray-950 
                                            border-gray-200 
                                            dark:border-gray-800 
                                            text-gray-900 
                                            dark:text-gray-100 
                                            pl-9
                                            w-full
                                        "
                                    />
                                </div>
                            </FormField>
                        </FormGrid>
                    </FormCard>

                    {/* Location Details */}
                    <FormCard 
                        title="Location Details"
                        icon={<MapPin className="h-4 w-4" />}
                        iconColor="text-emerald-600 dark:text-emerald-500"
                        contentClassName="space-y-4"
                    >
                        <FormField label="Street Address">
                            <Input
                                id="address"
                                value={data.address}
                                onChange={(e) => setData('address', e.target.value)}
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full
                                "
                            />
                        </FormField>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField label="City">
                                <Input
                                    id="city"
                                    value={data.city}
                                    onChange={(e) => setData('city', e.target.value)}
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="State / Province">
                                <Input
                                    id="state"
                                    value={data.state}
                                    onChange={(e) => setData('state', e.target.value)}
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Postal Code">
                                <Input
                                    id="postal_code"
                                    value={data.postal_code}
                                    onChange={(e) => setData('postal_code', e.target.value)}
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>
                        </div>

                        <FormField label="Country">
                            <Input
                                id="country"
                                value={data.country}
                                onChange={(e) => setData('country', e.target.value)}
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full
                                "
                            />
                        </FormField>
                    </FormCard>

                    {/* Additional Information */}
                    <FormCard 
                        title="Additional Information"
                        icon={<Info className="h-4 w-4" />}
                        iconColor="text-purple-600 dark:text-purple-500"
                        contentClassName="space-y-4"
                    >
                        <FormField label="Internal Notes">
                            <Textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                placeholder="Add any specific details about the customer (e.g., preferred contact times, loyalty status)..."
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full 
                                    min-h-[120px]
                                    resize-y
                                "
                            />
                        </FormField>
                    </FormCard>

                    {/* Action Buttons */}
                    <ActionButtons 
                        cancelUrl="/customers"
                        submitLabel="Save Customer"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}