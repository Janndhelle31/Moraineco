import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Package, DollarSign, Boxes, Truck, Info } from 'lucide-react';

// Import reusable components
import PageContainer from '@/components/layouts/create/PageContainer';
import PageHeader from '@/components/layouts/create/PageHeader';
import FormCard from '@/components/layouts/create/FormCard';
import { FormGrid, FormField } from '@/components/layouts/create/FormSection';
import ActionButtons from '@/components/layouts/create/ActionButtons';

interface PartsEditProps extends PageProps {
    part: Part;
}

export default function PartsEdit({ part }: PartsEditProps) {
    const { data, setData, put, processing, errors } = useForm({
        part_number: part.part_number,
        name: part.name,
        description: part.description || '',
        category: part.category,
        manufacturer: part.manufacturer,
        vehicle_make: part.vehicle_make || '',
        vehicle_model: part.vehicle_model || '',
        vehicle_year_from: part.vehicle_year_from?.toString() || '',
        vehicle_year_to: part.vehicle_year_to?.toString() || '',
        oem_number: part.oem_number || '',
        price: part.price.toString(),
        cost: part.cost.toString(),
        stock_quantity: part.stock_quantity.toString(),
        min_stock_level: part.min_stock_level.toString(),
        max_stock_level: part.max_stock_level.toString(),
        location: part.location || '',
        notes: part.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/parts/${part.id}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${part.name}`} />
            
            <PageContainer>
                <PageHeader 
                    title="Edit Part"
                    subtitle={part.part_number}
                    backUrl={`/parts/${part.id}`}
                />

                <form onSubmit={handleSubmit} className="space-y-6 pb-12">
                    {/* Basic Part Information */}
                    <FormCard 
                        title="Part Information"
                        icon={<Package className="h-5 w-5" />}
                        iconColor="text-primary"
                    >
                        <FormGrid>
                            <FormField label="Part Number" required>
                                <Input
                                    id="part_number"
                                    value={data.part_number}
                                    onChange={(e) => setData('part_number', e.target.value)}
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
                                {errors.part_number && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.part_number}</p>
                                )}
                            </FormField>

                            <FormField label="Part Name" required>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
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
                                {errors.name && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.name}</p>
                                )}
                            </FormField>

                            <FormField label="Category" required>
                                <Select 
                                    value={data.category}
                                    onValueChange={(value) => setData('category', value as any)}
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
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="engine">Engine</SelectItem>
                                        <SelectItem value="transmission">Transmission</SelectItem>
                                        <SelectItem value="brake">Brake</SelectItem>
                                        <SelectItem value="suspension">Suspension</SelectItem>
                                        <SelectItem value="electrical">Electrical</SelectItem>
                                        <SelectItem value="body">Body</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.category && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.category}</p>
                                )}
                            </FormField>

                            <FormField label="Manufacturer" required>
                                <Input
                                    id="manufacturer"
                                    value={data.manufacturer}
                                    onChange={(e) => setData('manufacturer', e.target.value)}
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
                                {errors.manufacturer && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.manufacturer}</p>
                                )}
                            </FormField>

                            <FormField label="OEM Number">
                                <Input
                                    id="oem_number"
                                    value={data.oem_number}
                                    onChange={(e) => setData('oem_number', e.target.value)}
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
                            </FormField>

                            <FormField label="Storage Location">
                                <Input
                                    id="location"
                                    value={data.location}
                                    onChange={(e) => setData('location', e.target.value)}
                                    placeholder="e.g., Aisle 1, Shelf B"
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

                    {/* Pricing Information */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <FormCard 
                            title="Pricing"
                            icon={<DollarSign className="h-4 w-4" />}
                            iconColor="text-emerald-600 dark:text-emerald-500"
                            contentClassName="space-y-4"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <FormField label="Selling Price ($)" required>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        required
                                        className="
                                            bg-white 
                                            dark:bg-gray-950 
                                            border-gray-200 
                                            dark:border-gray-800 
                                            text-gray-900 
                                            dark:text-gray-100 
                                            w-full
                                            border-primary/20
                                        "
                                    />
                                    {errors.price && (
                                        <p className="text-xs text-destructive font-medium mt-1">{errors.price}</p>
                                    )}
                                </FormField>

                                <FormField label="Cost Price ($)" required>
                                    <Input
                                        id="cost"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.cost}
                                        onChange={(e) => setData('cost', e.target.value)}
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
                                    {errors.cost && (
                                        <p className="text-xs text-destructive font-medium mt-1">{errors.cost}</p>
                                    )}
                                </FormField>
                            </div>
                        </FormCard>

                        <FormCard 
                            title="Inventory Management"
                            icon={<Boxes className="h-4 w-4" />}
                            iconColor="text-blue-600 dark:text-blue-500"
                            contentClassName="space-y-4"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <FormField label="Current Stock" required>
                                    <Input
                                        id="stock_quantity"
                                        type="number"
                                        min="0"
                                        value={data.stock_quantity}
                                        onChange={(e) => setData('stock_quantity', e.target.value)}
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
                                    {errors.stock_quantity && (
                                        <p className="text-xs text-destructive font-medium mt-1">{errors.stock_quantity}</p>
                                    )}
                                </FormField>

                                <FormField label="Minimum Stock Level" required>
                                    <Input
                                        id="min_stock_level"
                                        type="number"
                                        min="0"
                                        value={data.min_stock_level}
                                        onChange={(e) => setData('min_stock_level', e.target.value)}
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
                                    {errors.min_stock_level && (
                                        <p className="text-xs text-destructive font-medium mt-1">{errors.min_stock_level}</p>
                                    )}
                                </FormField>
                            </div>

                            <FormField label="Maximum Stock Level" required>
                                <Input
                                    id="max_stock_level"
                                    type="number"
                                    min="0"
                                    value={data.max_stock_level}
                                    onChange={(e) => setData('max_stock_level', e.target.value)}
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
                                {errors.max_stock_level && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.max_stock_level}</p>
                                )}
                            </FormField>
                        </FormCard>
                    </div>

                    {/* Vehicle Compatibility */}
                    <FormCard 
                        title="Vehicle Compatibility"
                        icon={<Truck className="h-4 w-4" />}
                        iconColor="text-amber-600 dark:text-amber-500"
                        contentClassName="space-y-4"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <FormField label="Make">
                                <Input
                                    placeholder="Toyota"
                                    value={data.vehicle_make}
                                    onChange={(e) => setData('vehicle_make', e.target.value)}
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

                            <FormField label="Model">
                                <Input
                                    placeholder="Camry"
                                    value={data.vehicle_model}
                                    onChange={(e) => setData('vehicle_model', e.target.value)}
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

                            <FormField label="Year From">
                                <Input
                                    placeholder="2018"
                                    value={data.vehicle_year_from}
                                    onChange={(e) => setData('vehicle_year_from', e.target.value)}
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

                            <FormField label="Year To">
                                <Input
                                    placeholder="2024"
                                    value={data.vehicle_year_to}
                                    onChange={(e) => setData('vehicle_year_to', e.target.value)}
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
                    </FormCard>

                    {/* Additional Information */}
                    <FormCard 
                        title="Additional Information"
                        icon={<Info className="h-4 w-4" />}
                        iconColor="text-purple-600 dark:text-purple-500"
                        contentClassName="space-y-4"
                    >
                        <FormField label="Description">
                            <Textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={3}
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full 
                                    min-h-[100px]
                                    resize-y
                                "
                            />
                        </FormField>

                        <FormField label="Notes">
                            <Textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                rows={3}
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full 
                                    min-h-[100px]
                                    resize-y
                                "
                            />
                        </FormField>
                    </FormCard>

                    {/* Action Buttons */}
                    <ActionButtons 
                        cancelUrl={`/parts/${part.id}`}
                        submitLabel="Update Part"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}