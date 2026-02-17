import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Discount } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Plus, Search, Edit, Trash2, Percent, Calendar } from 'lucide-react';
import { useState } from 'react';

interface DiscountsProps extends PageProps {
    discounts: {
        data: Discount[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search?: string;
        is_active?: boolean;
    };
}

export default function DiscountsIndex({ discounts, filters }: DiscountsProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/discounts', { search }, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this discount?')) {
            router.delete(`/discounts/${id}`);
        }
    };

    const handleToggleActive = (discount: Discount) => {
        router.put(`/discounts/${discount.id}`, {
            ...discount,
            is_active: !discount.is_active
        });
    };

    const isDiscountValid = (discount: Discount) => {
        const now = new Date();
        const validFrom = new Date(discount.valid_from);
        const validUntil = discount.valid_until ? new Date(discount.valid_until) : null;

        if (now < validFrom) return 'upcoming';
        if (validUntil && now > validUntil) return 'expired';
        if (discount.usage_limit && discount.used_count >= discount.usage_limit) return 'used_up';
        return 'active';
    };

    const getValidityBadge = (discount: Discount) => {
        const status = isDiscountValid(discount);
        
        switch (status) {
            case 'active':
                return <Badge variant="success" className="bg-green-100 text-green-800">Active</Badge>;
            case 'upcoming':
                return <Badge variant="outline" className="bg-blue-100 text-blue-800">Upcoming</Badge>;
            case 'expired':
                return <Badge variant="destructive">Expired</Badge>;
            case 'used_up':
                return <Badge variant="warning" className="bg-yellow-100 text-yellow-800">Used Up</Badge>;
        }
    };

    return (
        <AppLayout>
            <Head title="Discounts & Pricing" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Discounts & Pricing</h2>
                    <Button asChild>
                        <Link href="/discounts/create">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Discount
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Discount Rules</CardTitle>
                        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                            <Input
                                type="text"
                                placeholder="Search discounts..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Button type="submit" size="icon">
                                <Search className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Code</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Value</TableHead>
                                    <TableHead>Applies To</TableHead>
                                    <TableHead>Validity Period</TableHead>
                                    <TableHead>Usage</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {discounts.data.map((discount) => (
                                    <TableRow key={discount.id}>
                                        <TableCell className="font-medium">{discount.name}</TableCell>
                                        <TableCell>
                                            {discount.code ? (
                                                <Badge variant="outline">{discount.code}</Badge>
                                            ) : (
                                                '-'
                                            )}
                                        </TableCell>
                                        <TableCell className="capitalize">{discount.type}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center">
                                                <Percent className="mr-1 h-3 w-3" />
                                                {discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value}`}
                                            </div>
                                        </TableCell>
                                        <TableCell className="capitalize">{discount.applies_to.replace('_', ' ')}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center text-sm">
                                                <Calendar className="mr-1 h-3 w-3" />
                                                {new Date(discount.valid_from).toLocaleDateString()}
                                                {discount.valid_until && ` - ${new Date(discount.valid_until).toLocaleDateString()}`}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {discount.usage_limit ? (
                                                <span>{discount.used_count}/{discount.usage_limit}</span>
                                            ) : (
                                                `${discount.used_count} uses`
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                {getValidityBadge(discount)}
                                                <Switch
                                                    checked={discount.is_active}
                                                    onCheckedChange={() => handleToggleActive(discount)}
                                                />
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end space-x-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/discounts/${discount.id}/edit`}>
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon" 
                                                    onClick={() => handleDelete(discount.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Showing {discounts.data.length} of {discounts.total} discounts
                            </p>
                            <div className="flex space-x-2">
                                {discounts.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/discounts', { page: discounts.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {discounts.current_page < discounts.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/discounts', { page: discounts.current_page + 1 })}
                                    >
                                        Next
                                    </Button>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}