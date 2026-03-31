import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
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

export default function PartsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        part_number: '',
        name: '',
        description: '',
        category: 'engine',
        manufacturer: '',
        vehicle_make: '',
        vehicle_model: '',
        vehicle_year_from: '',
        vehicle_year_to: '',
        oem_number: '',
        price: '',
        cost: '',
        stock_quantity: '0',
        min_stock_level: '5',
        max_stock_level: '50',
        location: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/parts');
    };

    return (
        <AppLayout>
            <Head title="Add Part" />
            
            <PageContainer>
                <PageHeader 
                    title="Add New Part"
                    subtitle="Fill in the details to add a new item to your inventory"
                    backUrl="/parts"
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
                                    placeholder="e.g., BP-12345"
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
                                    placeholder="e.g., Brake Pad Set"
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
                                    onValueChange={(value) => setData('category', value)}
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
                            </FormField>

                            <FormField label="Manufacturer" required>
                                <Input
                                    id="manufacturer"
                                    value={data.manufacturer}
                                    onChange={(e) => setData('manufacturer', e.target.value)}
                                    placeholder="e.g., Bosch"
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

                            <FormField label="OEM Number">
                                <Input
                                    id="oem_number"
                                    value={data.oem_number}
                                    onChange={(e) => setData('oem_number', e.target.value)}
                                    placeholder="e.g., 12345-ABCDE"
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
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        placeholder="0.00"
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
                                </FormField>

                                <FormField label="Cost Price ($)" required>
                                    <Input
                                        id="cost"
                                        type="number"
                                        step="0.01"
                                        value={data.cost}
                                        onChange={(e) => setData('cost', e.target.value)}
                                        placeholder="0.00"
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
                            </div>
                        </FormCard>

                        <FormCard 
                            title="Inventory Management"
                            icon={<Boxes className="h-4 w-4" />}
                            iconColor="text-blue-600 dark:text-blue-500"
                            contentClassName="space-y-4"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <FormField label="Initial Stock">
                                    <Input
                                        id="stock_quantity"
                                        type="number"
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
                                </FormField>

                                <FormField label="Min Alert Level">
                                    <Input
                                        id="min_stock_level"
                                        type="number"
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
                                </FormField>
                            </div>

                            <FormField label="Max Stock Level">
                                <Input
                                    id="max_stock_level"
                                    type="number"
                                    value={data.max_stock_level}
                                    onChange={(e) => setData('max_stock_level', e.target.value)}
                                    placeholder="Maximum stock before reorder"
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
                                placeholder="Detailed specifications, compatibility notes, or item condition..."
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

                        <FormField label="Notes">
                            <Textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                placeholder="Additional notes, warranty information, or special handling instructions..."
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
                        cancelUrl="/parts"
                        submitLabel="Create Part"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}