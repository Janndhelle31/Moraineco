import { Head, Link, router } from '@inertiajs/react';
import { PageProps, InventoryTransaction } from '@/types';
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
import { 
    Search, 
    Filter, 
    Download,
    TrendingUp,
    TrendingDown,
    Settings
} from 'lucide-react';
import { useState } from 'react';

interface TransactionsProps extends PageProps {
    transactions: {
        data: (InventoryTransaction & { part: { name: string; part_number: string } })[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: {
        part_id?: string;
        type?: string;
        date_from?: string;
        date_to?: string;
    };
}

export default function Transactions({ transactions, filters }: TransactionsProps) {
    const [search, setSearch] = useState('');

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
            <Head title="Inventory Transactions" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Inventory Transactions</h2>
                    <div className="flex space-x-2">
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                        <Button variant="outline">
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Transaction Log</CardTitle>
                            <div className="flex w-full max-w-sm items-center space-x-2">
                                <Input
                                    type="text"
                                    placeholder="Search transactions..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <Button type="submit" size="icon">
                                    <Search className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Part</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Unit Price</TableHead>
                                    <TableHead>Total Value</TableHead>
                                    <TableHead>Reference</TableHead>
                                    <TableHead>Notes</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.data.map((transaction) => (
                                    <TableRow key={transaction.id}>
                                        <TableCell>
                                            {new Date(transaction.created_at).toLocaleString()}
                                        </TableCell>
                                        <TableCell>
                                            <Link 
                                                href={`/parts/${transaction.part_id}`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                <div>
                                                    <p className="font-medium">{transaction.part.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {transaction.part.part_number}
                                                    </p>
                                                </div>
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                {getTransactionIcon(transaction.type)}
                                                {getTransactionBadge(transaction.type)}
                                            </div>
                                        </TableCell>
                                        <TableCell className={
                                            transaction.type === 'in' ? 'text-green-600 font-bold' : 
                                            transaction.type === 'out' ? 'text-red-600 font-bold' : ''
                                        }>
                                            {transaction.type === 'in' ? '+' : 
                                             transaction.type === 'out' ? '-' : '±'}
                                            {Math.abs(transaction.quantity)}
                                        </TableCell>
                                        <TableCell>
                                            {transaction.unit_price ? `$${transaction.unit_price}` : '-'}
                                        </TableCell>
                                        <TableCell>
                                            {transaction.unit_price ? 
                                                `$${(transaction.quantity * transaction.unit_price).toFixed(2)}` : 
                                                '-'
                                            }
                                        </TableCell>
                                        <TableCell>
                                            {transaction.reference_type ? (
                                                <Badge variant="outline">
                                                    {transaction.reference_type}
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
                                        onClick={() => router.get('/inventory/transactions', { page: transactions.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {transactions.current_page < transactions.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/inventory/transactions', { page: transactions.current_page + 1 })}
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