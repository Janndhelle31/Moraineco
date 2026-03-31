import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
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

export default function DiscountsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        code: '',
        type: 'percentage',
        value: '',
        applies_to: 'all',
        applies_to_id: '',
        min_purchase: '',
        max_discount: '',
        valid_from: new Date().toISOString().split('T')[0],
        valid_until: '',
        usage_limit: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/discounts');
    };

    return (
        <AppLayout>
            <Head title="Create Discount" />
            
            <PageContainer>
                <PageHeader 
                    title="Create Discount"
                    subtitle="Configure promotional rules and coupon codes"
                    backUrl="/discounts"
                    actions={
                        <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                            <div className={`h-2 w-2 rounded-full ${data.is_active ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                            <span className="text-xs font-medium text-indigo-400">
                                {data.is_active ? 'Draft is Active' : 'Draft is Inactive'}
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
                                    placeholder="e.g., Seasonal Grand Opening"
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

                            <FormField label="Coupon Code">
                                <Input
                                    id="code"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value.toUpperCase())}
                                    placeholder="E.G., SAVE20"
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
                                        placeholder={data.type === 'percentage' ? '20' : '50.00'}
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
                                <FormField label={`Target ${data.applies_to} ID`} required>
                                    <Input
                                        id="applies_to_id"
                                        value={data.applies_to_id}
                                        onChange={(e) => setData('applies_to_id', e.target.value)}
                                        placeholder={`Enter the specific ${data.applies_to} identification number`}
                                        className="
                                            bg-white 
                                            dark:bg-gray-950 
                                            border-gray-200 
                                            dark:border-gray-800 
                                            text-gray-900 
                                            dark:text-gray-100 
                                            border-indigo-500/20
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
                                    placeholder="0.00"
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
                                    placeholder="No Limit"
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

                            <FormField label="Total Usage Limit">
                                <Input
                                    id="usage_limit"
                                    type="number"
                                    value={data.usage_limit}
                                    onChange={(e) => setData('usage_limit', e.target.value)}
                                    placeholder="Unlimited"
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
                                    <span className="text-base font-medium">Set as Active</span>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Discounts will be applicable immediately upon saving.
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
                        submitLabel="Create Discount"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}