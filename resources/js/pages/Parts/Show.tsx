import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
    ArrowLeft, 
    Edit, 
    Package, 
    DollarSign, 
    Truck,
    History,
    AlertTriangle,
    Plus
} from 'lucide-react';

interface PartsShowProps extends PageProps {
    part: Part & {
        inventory_transactions: Array<{
            id: number;
            type: string;
            quantity: number;
            created_at: string;
            notes: string;
        }>;
    };
}

export default function PartsShow({ part }: PartsShowProps) {
    const handleAdjustStock = () => {
        const quantity = prompt('Enter quantity to add/remove (use negative for removal):');
        if (quantity) {
            const numQuantity = parseInt(quantity);
            const type = numQuantity > 0 ? 'in' : 'out';
            
            router.post('/inventory/adjust', {
                part_id: part.id,
                quantity: Math.abs(numQuantity),
                type: type,
                notes: 'Manual adjustment from part page'
            });
        }
    };

    return (
        <AppLayout>
            <Head title={`${part.name}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/parts">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">{part.name}</h2>
                            <p className="text-muted-foreground">
                                Part #: {part.part_number} | OEM: {part.oem_number || 'N/A'}
                            </p>
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <Button variant="outline" onClick={handleAdjustStock}>
                            <Package className="mr-2 h-4 w-4" />
                            Adjust Stock
                        </Button>
                        <Button asChild>
                            <Link href={`/parts/${part.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Part
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Stock Status Banner */}
                {part.stock_quantity <= part.min_stock_level && (
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                        <div className="flex">
                            <AlertTriangle className="h-5 w-5 text-yellow-400" />
                            <p className="ml-3 text-sm text-yellow-700">
                                Low stock alert! Current stock ({part.stock_quantity}) is below minimum level ({part.min_stock_level}).
                                {part.stock_quantity === 0 && ' This item is out of stock!'}
                            </p>
                        </div>
                    </div>
                )}

                {/* Details Grid */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <Package className="mr-2 h-5 w-5" />
                                Stock Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2">
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Current Stock:</dt>
                                    <dd className={`font-bold ${
                                        part.stock_quantity <= part.min_stock_level ? 'text-yellow-600' : ''
                                    }`}>
                                        {part.stock_quantity}
                                    </dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Minimum Level:</dt>
                                    <dd>{part.min_stock_level}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Maximum Level:</dt>
                                    <dd>{part.max_stock_level}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Location:</dt>
                                    <dd>{part.location || 'Not specified'}</dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <DollarSign className="mr-2 h-5 w-5" />
                                Pricing
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2">
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Cost Price:</dt>
                                    <dd>${part.cost.toFixed(2)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Selling Price:</dt>
                                    <dd>${part.price.toFixed(2)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Profit Margin:</dt>
                                    <dd className="text-green-600">
                                        ${(part.price - part.cost).toFixed(2)} 
                                        ({((part.price - part.cost) / part.cost * 100).toFixed(1)}%)
                                    </dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Stock Value:</dt>
                                    <dd>${(part.stock_quantity * part.cost).toFixed(2)}</dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <Truck className="mr-2 h-5 w-5" />
                                Vehicle Compatibility
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {part.vehicle_make ? (
                                <dl className="space-y-2">
                                    <div className="flex justify-between">
                                        <dt className="text-muted-foreground">Make:</dt>
                                        <dd>{part.vehicle_make}</dd>
                                    </div>
                                    <div className="flex justify-between">
                                        <dt className="text-muted-foreground">Model:</dt>
                                        <dd>{part.vehicle_model || 'All'}</dd>
                                    </div>
                                    {(part.vehicle_year_from || part.vehicle_year_to) && (
                                        <div className="flex justify-between">
                                            <dt className="text-muted-foreground">Years:</dt>
                                            <dd>
                                                {part.vehicle_year_from || 'Any'} - {part.vehicle_year_to || 'Any'}
                                            </dd>
                                        </div>
                                    )}
                                </dl>
                            ) : (
                                <p className="text-muted-foreground">Universal Part</p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="transactions" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="transactions">
                            <History className="mr-2 h-4 w-4" />
                            Transaction History
                        </TabsTrigger>
                        <TabsTrigger value="details">
                            <Package className="mr-2 h-4 w-4" />
                            Details
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="transactions">
                        <Card>
                            <CardHeader>
                                <CardTitle>Stock Movements</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {part.inventory_transactions && part.inventory_transactions.length > 0 ? (
                                    <div className="space-y-4">
                                        {part.inventory_transactions.map((transaction) => (
                                            <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div className="flex items-center space-x-4">
                                                    {transaction.type === 'in' ? (
                                                        <Plus className="h-5 w-5 text-green-500" />
                                                    ) : (
                                                        <Package className="h-5 w-5 text-red-500" />
                                                    )}
                                                    <div>
                                                        <p className="font-medium">
                                                            {transaction.type === 'in' ? 'Stock Added' : 'Stock Removed'}
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {new Date(transaction.created_at).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className={`font-bold ${
                                                        transaction.type === 'in' ? 'text-green-600' : 'text-red-600'
                                                    }`}>
                                                        {transaction.type === 'in' ? '+' : '-'}{transaction.quantity}
                                                    </p>
                                                    {transaction.notes && (
                                                        <p className="text-xs text-muted-foreground">{transaction.notes}</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted-foreground">No transaction history available.</p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="details">
                        <Card>
                            <CardHeader>
                                <CardTitle>Part Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <dl className="grid grid-cols-2 gap-4">
                                    <div>
                                        <dt className="text-sm text-muted-foreground">Manufacturer</dt>
                                        <dd className="font-medium">{part.manufacturer}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm text-muted-foreground">Category</dt>
                                        <dd className="font-medium capitalize">{part.category}</dd>
                                    </div>
                                    <div className="col-span-2">
                                        <dt className="text-sm text-muted-foreground">Description</dt>
                                        <dd className="mt-1">{part.description || 'No description available.'}</dd>
                                    </div>
                                    {part.notes && (
                                        <div className="col-span-2">
                                            <dt className="text-sm text-muted-foreground">Notes</dt>
                                            <dd className="mt-1 whitespace-pre-wrap">{part.notes}</dd>
                                        </div>
                                    )}
                                </dl>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="flex space-x-4">
                        <Button variant="outline" asChild>
                            <Link href={`/inventory/part-transactions/${part.id}`}>
                                <History className="mr-2 h-4 w-4" />
                                View All Transactions
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}