import { Head, Link } from '@inertiajs/react';
import { PageProps, Part, InventoryTransaction } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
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
import { ArrowLeft, Package, TrendingUp, TrendingDown, Settings } from 'lucide-react';

interface PartTransactionsProps extends PageProps {
    part: Part;
    transactions: {
        data: InventoryTransaction[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

export default function PartTransactions({ part, transactions }: PartTransactionsProps) {
    const getTransactionBadge = (type: string) => {
        switch (type) {
            case 'in':
                return <Badge variant="success" className="bg-green-100 text-green-800">Stock In</Badge>;
            case 'out':
                return <Badge variant="destructive">Stock Out</Badge>;
            case 'adjustment':
                return <Badge variant="warning" className="bg-yellow-100 text-yellow-800">Adjustment</Badge>;
            default:
                return <Badge>{type}</Badge>;
        }
    };

    const getTransactionIcon = (type: string) => {
        switch (type) {
            case 'in':
                return <TrendingUp className="h-4 w-4 text-green-500" />;
            case 'out':
                return <TrendingDown className="h-4 w-4 text-red-500" />;
            case 'adjustment':
                return <Settings className="h-4 w-4 text-yellow-500" />;
            default:
                return null;
        }
    };

    return (
        <AppLayout>
            <Head title={`${part.name} - Transactions`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/inventory">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                {part.name}
                            </h2>
                            <p className="text-muted-foreground">
                                Part #: {part.part_number} | Current Stock: {part.stock_quantity}
                            </p>
                        </div>
                    </div>
                    <Button asChild>
                        <Link href={`/parts/${part.id}/edit`}>
                            Edit Part
                        </Link>
                    </Button>
                </div>

                {/* Stock Summary */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Current Stock</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{part.stock_quantity}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Min Level</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{part.min_stock_level}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Max Level</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{part.max_stock_level}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ${(part.stock_quantity * part.cost).toFixed(2)}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Transaction History */}
                <Card>
                    <CardHeader>
                        <CardTitle>Transaction History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Unit Price</TableHead>
                                    <TableHead>Reference</TableHead>
                                    <TableHead>Notes</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.data.map((transaction) => (
                                    <TableRow key={transaction.id}>
                                        <TableCell>
                                            {new Date(transaction.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                {getTransactionIcon(transaction.type)}
                                                {getTransactionBadge(transaction.type)}
                                            </div>
                                        </TableCell>
                                        <TableCell className={transaction.type === 'in' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                                            {transaction.type === 'in' ? '+' : '-'}{Math.abs(transaction.quantity)}
                                        </TableCell>
                                        <TableCell>
                                            {transaction.unit_price ? `$${transaction.unit_price}` : '-'}
                                        </TableCell>
                                        <TableCell>
                                            {transaction.reference_type ? (
                                                <Badge variant="outline">
                                                    {transaction.reference_type}: #{transaction.reference_id}
                                                </Badge>
                                            ) : '-'}
                                        </TableCell>
                                        <TableCell className="max-w-xs truncate">
                                            {transaction.notes || '-'}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Showing {transactions.data.length} of {transactions.total} transactions
                            </p>
                            <div className="flex space-x-2">
                                {transactions.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get(`/inventory/part-transactions/${part.id}`, { page: transactions.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {transactions.current_page < transactions.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get(`/inventory/part-transactions/${part.id}`, { page: transactions.current_page + 1 })}
                                    >
                                        Next
                                    </Button>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="flex space-x-4">
                        <Button variant="outline" onClick={() => {
                            const quantity = prompt('Enter quantity to add:');
                            if (quantity) {
                                router.post('/inventory/adjust', {
                                    part_id: part.id,
                                    quantity: parseInt(quantity),
                                    type: 'in',
                                    notes: 'Manual stock adjustment'
                                });
                            }
                        }}>
                            <TrendingUp className="mr-2 h-4 w-4" />
                            Add Stock
                        </Button>
                        <Button variant="outline" onClick={() => {
                            const quantity = prompt('Enter quantity to remove:');
                            if (quantity) {
                                router.post('/inventory/adjust', {
                                    part_id: part.id,
                                    quantity: parseInt(quantity),
                                    type: 'out',
                                    notes: 'Manual stock adjustment'
                                });
                            }
                        }}>
                            <TrendingDown className="mr-2 h-4 w-4" />
                            Remove Stock
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}