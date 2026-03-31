import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Vehicle } from '@/types';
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

interface VehiclesEditProps extends PageProps {
    vehicle: Vehicle;
    customers: Array<{ id: number; name: string; company: string | null }>;
}

export default function VehiclesEdit({ vehicle, customers }: VehiclesEditProps) {
    const { data, setData, put, processing, errors } = useForm({
        customer_id: vehicle.customer_id.toString(),
        make: vehicle.make,
        model: vehicle.model,
        year: vehicle.year.toString(),
        license_plate: vehicle.license_plate,
        vin: vehicle.vin,
        engine_type: vehicle.engine_type || '',
        transmission: vehicle.transmission || '',
        notes: vehicle.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/vehicles/${vehicle.id}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${vehicle.make} ${vehicle.model}`} />
            
            <PageContainer>
                <PageHeader 
                    title="Edit Vehicle"
                    subtitle={`${vehicle.make} ${vehicle.model} - ${vehicle.license_plate}`}
                    backUrl={`/vehicles/${vehicle.id}`}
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
                                                <SelectValue placeholder="Select customer" />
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
                                                        {customer.name} {customer.company ? `(${customer.company})` : ''}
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
                                {errors.make && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.make}</p>
                                )}
                            </FormField>

                            <FormField label="Model" required>
                                <Input
                                    id="model"
                                    value={data.model}
                                    onChange={(e) => setData('model', e.target.value)}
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
                                {errors.model && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.model}</p>
                                )}
                            </FormField>

                            <FormField label="Year" required>
                                <Input
                                    id="year"
                                    type="number"
                                    min="1900"
                                    max={new Date().getFullYear() + 1}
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
                                {errors.year && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.year}</p>
                                )}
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
                                        <SelectItem value="V4">V4</SelectItem>
                                        <SelectItem value="V6">V6</SelectItem>
                                        <SelectItem value="V8">V8</SelectItem>
                                        <SelectItem value="Electric">Electric</SelectItem>
                                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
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
                                        <SelectValue placeholder="Select transmission" />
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
                                        <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                        </FormCard>

                        <FormCard 
                            title="Additional Information"
                            icon={<Info className="h-4 w-4" />}
                            iconColor="text-purple-600 dark:text-purple-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Notes">
                                <Textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={4}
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
                        cancelUrl={`/vehicles/${vehicle.id}`}
                        submitLabel="Update Vehicle"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}