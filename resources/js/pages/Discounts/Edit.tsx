import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Discount } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tag, ShieldCheck, Calendar, Percent, DollarSign, Info } from 'lucide-react';

// Import reusable components
import PageContainer from '@/components/layouts/create/PageContainer';
import PageHeader from '@/components/layouts/create/PageHeader';
import FormCard from '@/components/layouts/create/FormCard';
import { FormGrid, FormField } from '@/components/layouts/create/FormSection';
import ActionButtons from '@/components/layouts/create/ActionButtons';

interface DiscountsEditProps extends PageProps {
    discount: Discount;
}

export default function DiscountsEdit({ discount }: DiscountsEditProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: discount.name,
        code: discount.code || '',
        type: discount.type,
        value: discount.value.toString(),
        applies_to: discount.applies_to,
        applies_to_id: discount.applies_to_id?.toString() || '',
        min_purchase: discount.min_purchase?.toString() || '',
        max_discount: discount.max_discount?.toString() || '',
        valid_from: discount.valid_from.split('T')[0],
        valid_until: discount.valid_until?.split('T')[0] || '',
        usage_limit: discount.usage_limit?.toString() || '',
        is_active: discount.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/discounts/${discount.id}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${discount.name}`} />
            
            <PageContainer>
                <PageHeader 
                    title="Edit Discount"
                    subtitle={`${discount.code ? `Code: ${discount.code}` : 'No code'}`}
                    backUrl="/discounts"
                    actions={
                        <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                            <div className={`h-2 w-2 rounded-full ${data.is_active ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                            <span className="text-xs font-medium text-indigo-400">
                                {data.is_active ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    }
                />

                <form onSubmit={handleSubmit} className="space-y-6 pb-12">
                    {/* Core Identity */}
                    <FormCard 
                        title="Discount Configuration"
                        icon={<Tag className="h-5 w-5" />}
                        iconColor="text-indigo-500"
                    >
                        <FormGrid>
                            <FormField label="Discount Name" required>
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
                                        transition-all
                                        duration-200
                                    "
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.name}</p>
                                )}
                            </FormField>

                            <FormField label="Discount Code">
                                <Input
                                    id="code"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value.toUpperCase())}
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        font-mono 
                                        uppercase 
                                        tracking-widest
                                        w-full
                                    "
                                />
                            </FormField>
                        </FormGrid>
                    </FormCard>

                    {/* Reward & Scope */}
                    <FormCard 
                        title="Reward & Scope"
                        icon={<ShieldCheck className="h-4 w-4" />}
                        iconColor="text-emerald-600 dark:text-emerald-500"
                        contentClassName="space-y-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormField label="Discount Type">
                                <Select 
                                    value={data.type}
                                    onValueChange={(value) => setData('type', value as 'percentage' | 'fixed')}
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
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                                        <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>

                            <FormField label={`Value ${data.type === 'percentage' ? '(%)' : '($)'}`}>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        {data.type === 'percentage' ? (
                                            <Percent className="h-4 w-4" />
                                        ) : (
                                            <DollarSign className="h-4 w-4" />
                                        )}
                                    </div>
                                    <Input
                                        id="value"
                                        type="number"
                                        step={data.type === 'percentage' ? '1' : '0.01'}
                                        value={data.value}
                                        onChange={(e) => setData('value', e.target.value)}
                                        required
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

                            <FormField label="Applies To">
                                <Select 
                                    value={data.applies_to}
                                    onValueChange={(value) => setData('applies_to', value)}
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
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="all">All Items</SelectItem>
                                        <SelectItem value="customer">Specific Customer</SelectItem>
                                        <SelectItem value="tool">Specific Tool</SelectItem>
                                        <SelectItem value="part">Specific Part</SelectItem>
                                        <SelectItem value="service">Services Only</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                        </div>

                        {data.applies_to !== 'all' && data.applies_to !== 'service' && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                                <FormField label={`Target ${data.applies_to} ID`}>
                                    <Input
                                        id="applies_to_id"
                                        value={data.applies_to_id}
                                        onChange={(e) => setData('applies_to_id', e.target.value)}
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
                        )}
                    </FormCard>

                    {/* Constraints & Validity */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <FormCard 
                            title="Purchase Constraints"
                            icon={<Info className="h-4 w-4" />}
                            iconColor="text-amber-600 dark:text-amber-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Minimum Purchase ($)">
                                <Input
                                    id="min_purchase"
                                    type="number"
                                    step="0.01"
                                    value={data.min_purchase}
                                    onChange={(e) => setData('min_purchase', e.target.value)}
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

                            <FormField label="Maximum Discount ($)">
                                <Input
                                    id="max_discount"
                                    type="number"
                                    step="0.01"
                                    value={data.max_discount}
                                    onChange={(e) => setData('max_discount', e.target.value)}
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

                            <FormField label="Usage Limit">
                                <Input
                                    id="usage_limit"
                                    type="number"
                                    value={data.usage_limit}
                                    onChange={(e) => setData('usage_limit', e.target.value)}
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
                                <p className="text-xs text-muted-foreground mt-1">
                                    Used: {discount.used_count} times
                                </p>
                            </FormField>
                        </FormCard>

                        <FormCard 
                            title="Validity Period"
                            icon={<Calendar className="h-4 w-4" />}
                            iconColor="text-blue-600 dark:text-blue-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Valid From" required>
                                <Input
                                    id="valid_from"
                                    type="date"
                                    value={data.valid_from}
                                    onChange={(e) => setData('valid_from', e.target.value)}
                                    required
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                        [color-scheme:light:dark]
                                    "
                                />
                            </FormField>

                            <FormField label="Valid Until">
                                <Input
                                    id="valid_until"
                                    type="date"
                                    value={data.valid_until}
                                    onChange={(e) => setData('valid_until', e.target.value)}
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                        [color-scheme:light:dark]
                                    "
                                />
                            </FormField>

                            <div className="flex items-center justify-between p-4 rounded-lg bg-indigo-500/5 border dark:border-indigo-500/20 mt-4">
                                <div>
                                    <span className="text-base font-medium">Active Status</span>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {data.is_active ? 'Discount is currently active' : 'Discount is inactive'}
                                    </p>
                                </div>
                                <Switch
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) => setData('is_active', checked)}
                                />
                            </div>
                        </FormCard>
                    </div>

                    {/* Action Buttons */}
                    <ActionButtons 
                        cancelUrl="/discounts"
                        submitLabel="Update Discount"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}