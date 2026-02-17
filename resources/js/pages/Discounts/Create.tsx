import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Save, Percent } from 'lucide-react';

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

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/discounts">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h2 className="text-3xl font-bold tracking-tight">Create New Discount</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Discount Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Discount Name *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="e.g., Summer Sale 2024"
                                        required
                                    />
                                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="code">Discount Code</Label>
                                    <Input
                                        id="code"
                                        value={data.code}
                                        onChange={(e) => setData('code', e.target.value.toUpperCase())}
                                        placeholder="e.g., SUMMER20"
                                    />
                                    {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="type">Discount Type *</Label>
                                    <Select 
                                        value={data.type}
                                        onValueChange={(value) => setData('type', value as 'percentage' | 'fixed')}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="percentage">Percentage (%)</SelectItem>
                                            <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="value">Value *</Label>
                                    <Input
                                        id="value"
                                        type="number"
                                        step={data.type === 'percentage' ? '1' : '0.01'}
                                        min="0"
                                        value={data.value}
                                        onChange={(e) => setData('value', e.target.value)}
                                        placeholder={data.type === 'percentage' ? '20' : '50.00'}
                                        required
                                    />
                                    {errors.value && <p className="text-sm text-red-500">{errors.value}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="applies_to">Applies To *</Label>
                                    <Select 
                                        value={data.applies_to}
                                        onValueChange={(value) => setData('applies_to', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Items</SelectItem>
                                            <SelectItem value="customer">Specific Customer</SelectItem>
                                            <SelectItem value="tool">Specific Tool</SelectItem>
                                            <SelectItem value="part">Specific Part</SelectItem>
                                            <SelectItem value="service">Services Only</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {data.applies_to !== 'all' && data.applies_to !== 'service' && (
                                    <div className="space-y-2">
                                        <Label htmlFor="applies_to_id">Select ID *</Label>
                                        <Input
                                            id="applies_to_id"
                                            value={data.applies_to_id}
                                            onChange={(e) => setData('applies_to_id', e.target.value)}
                                            placeholder={`Enter ${data.applies_to} ID`}
                                        />
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <Label htmlFor="min_purchase">Minimum Purchase</Label>
                                    <Input
                                        id="min_purchase"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.min_purchase}
                                        onChange={(e) => setData('min_purchase', e.target.value)}
                                        placeholder="50.00"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="max_discount">Maximum Discount</Label>
                                    <Input
                                        id="max_discount"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.max_discount}
                                        onChange={(e) => setData('max_discount', e.target.value)}
                                        placeholder="100.00"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="valid_from">Valid From *</Label>
                                    <Input
                                        id="valid_from"
                                        type="date"
                                        value={data.valid_from}
                                        onChange={(e) => setData('valid_from', e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="valid_until">Valid Until</Label>
                                    <Input
                                        id="valid_until"
                                        type="date"
                                        value={data.valid_until}
                                        onChange={(e) => setData('valid_until', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="usage_limit">Usage Limit</Label>
                                    <Input
                                        id="usage_limit"
                                        type="number"
                                        min="1"
                                        value={data.usage_limit}
                                        onChange={(e) => setData('usage_limit', e.target.value)}
                                        placeholder="100"
                                    />
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <div className="flex items-center space-x-2">
                                        <Switch
                                            id="is_active"
                                            checked={data.is_active}
                                            onCheckedChange={(checked) => setData('is_active', checked)}
                                        />
                                        <Label htmlFor="is_active">Active</Label>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end space-x-2">
                            <Button variant="outline" asChild>
                                <Link href="/discounts">Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Create Discount
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}