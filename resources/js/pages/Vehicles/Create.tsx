import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Car, Users, Settings, Info } from 'lucide-react';

// Import reusable components
import PageContainer from '@/components/layouts/create/PageContainer';
import PageHeader from '@/components/layouts/create/PageHeader';
import FormCard from '@/components/layouts/create/FormCard';
import { FormGrid, FormField } from '@/components/layouts/create/FormSection';
import ActionButtons from '@/components/layouts/create/ActionButtons';

interface VehiclesCreateProps extends PageProps {
    customers: Array<{ id: number; name: string; company: string | null }>;
    selectedCustomerId?: string;
}

export default function VehiclesCreate({ customers, selectedCustomerId }: VehiclesCreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        customer_id: selectedCustomerId || '',
        make: '',
        model: '',
        year: new Date().getFullYear().toString(),
        license_plate: '',
        vin: '',
        engine_type: '',
        transmission: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/vehicles');
    };

    return (
        <AppLayout>
            <Head title="Add Vehicle" />
            
            <PageContainer>
                <PageHeader 
                    title="Add New Vehicle"
                    subtitle="Register a vehicle to a customer profile"
                    backUrl="/vehicles"
                />

                <form onSubmit={handleSubmit} className="space-y-6 pb-12">
                    {/* Vehicle Information */}
                    <FormCard 
                        title="Vehicle Specifications"
                        icon={<Car className="h-5 w-5" />}
                        iconColor="text-primary"
                    >
                        <FormGrid>
                            {/* Owner Selection - Full Width */}
                            <div className="col-span-1 md:col-span-2">
                                <FormField label="Assigned Owner" required>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60">
                                            <Users className="h-4 w-4" />
                                        </div>
                                        <Select 
                                            value={data.customer_id}
                                            onValueChange={(value) => setData('customer_id', value)}
                                        >
                                            <SelectTrigger className="
                                                bg-white 
                                                dark:bg-gray-950 
                                                border-gray-200 
                                                dark:border-gray-800 
                                                text-gray-900 
                                                dark:text-gray-100 
                                                w-full
                                                pl-9
                                                border-primary/20
                                                transition-all
                                                duration-200
                                            ">
                                                <SelectValue placeholder="Search or select customer" />
                                            </SelectTrigger>
                                            <SelectContent className="
                                                bg-white 
                                                dark:bg-gray-900 
                                                border-gray-200 
                                                dark:border-gray-800 
                                                text-gray-900 
                                                dark:text-gray-100
                                            ">
                                                {customers.map((customer) => (
                                                    <SelectItem key={customer.id} value={customer.id.toString()}>
                                                        {customer.name} {customer.company ? `— ${customer.company}` : ''}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    {errors.customer_id && (
                                        <p className="text-xs text-destructive font-medium mt-1">{errors.customer_id}</p>
                                    )}
                                </FormField>
                            </div>

                            <FormField label="License Plate" required>
                                <Input
                                    id="license_plate"
                                    value={data.license_plate}
                                    onChange={(e) => setData('license_plate', e.target.value.toUpperCase())}
                                    placeholder="ABC-1234"
                                    required
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        font-mono
                                        w-full
                                        transition-all
                                        duration-200
                                    "
                                />
                                {errors.license_plate && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.license_plate}</p>
                                )}
                            </FormField>

                            <FormField label="VIN" required>
                                <Input
                                    id="vin"
                                    value={data.vin}
                                    onChange={(e) => setData('vin', e.target.value.toUpperCase())}
                                    placeholder="17-character VIN"
                                    required
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        font-mono
                                        w-full
                                    "
                                />
                                {errors.vin && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.vin}</p>
                                )}
                            </FormField>

                            <FormField label="Make" required>
                                <Input
                                    id="make"
                                    value={data.make}
                                    onChange={(e) => setData('make', e.target.value)}
                                    placeholder="e.g., Toyota"
                                    required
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

                            <FormField label="Model" required>
                                <Input
                                    id="model"
                                    value={data.model}
                                    onChange={(e) => setData('model', e.target.value)}
                                    placeholder="e.g., Camry"
                                    required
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

                            <FormField label="Year" required>
                                <Input
                                    id="year"
                                    type="number"
                                    value={data.year}
                                    onChange={(e) => setData('year', e.target.value)}
                                    required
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
                        </FormGrid>
                    </FormCard>

                    {/* Powertrain Specifications */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <FormCard 
                            title="Engine & Transmission"
                            icon={<Settings className="h-4 w-4" />}
                            iconColor="text-amber-600 dark:text-amber-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Engine Type">
                                <Select 
                                    value={data.engine_type} 
                                    onValueChange={(value) => setData('engine_type', value)}
                                >
                                    <SelectTrigger className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    ">
                                        <SelectValue placeholder="Select engine type" />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="I4">I4 / V4</SelectItem>
                                        <SelectItem value="V6">V6</SelectItem>
                                        <SelectItem value="V8">V8</SelectItem>
                                        <SelectItem value="Electric">Electric</SelectItem>
                                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>

                            <FormField label="Transmission">
                                <Select 
                                    value={data.transmission} 
                                    onValueChange={(value) => setData('transmission', value)}
                                >
                                    <SelectTrigger className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    ">
                                        <SelectValue placeholder="Select transmission type" />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="Automatic">Automatic</SelectItem>
                                        <SelectItem value="Manual">Manual</SelectItem>
                                        <SelectItem value="CVT">CVT</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                        </FormCard>

                        <FormCard 
                            title="Additional Notes"
                            icon={<Info className="h-4 w-4" />}
                            iconColor="text-purple-600 dark:text-purple-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Mechanical Notes">
                                <Textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    placeholder="Describe existing issues, custom modifications, or special care instructions..."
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
                    </div>

                    {/* Action Buttons */}
                    <ActionButtons 
                        cancelUrl="/vehicles"
                        submitLabel="Save Vehicle"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}