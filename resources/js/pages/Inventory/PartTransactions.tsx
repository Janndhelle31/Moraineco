import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Part, InventoryTransaction } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { ArrowLeft, Package, TrendingUp, TrendingDown, Settings, Edit } from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner
} from '@/components/layouts/show';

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
                return <Badge variant="success" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Stock In</Badge>;
            case 'out':
                return <Badge variant="destructive">Stock Out</Badge>;
            case 'adjustment':
                return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">Adjustment</Badge>;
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

    // Helper function to safely format currency
    const formatCurrency = (value: any): string => {
        if (value === null || value === undefined) return '0.00';
        const num = Number(value);
        return isNaN(num) ? '0.00' : num.toFixed(2);
    };

    // Check for low stock warning
    const isLowStock = part.stock_quantity !== undefined && 
                       part.min_stock_level !== undefined && 
                       part.stock_quantity <= part.min_stock_level;
    
    const isOverStock = part.max_stock_level !== undefined && 
                        part.stock_quantity !== undefined && 
                        part.stock_quantity >= part.max_stock_level;

    // Prepare status banners
    const statusBanners: React.ReactNode[] = [];
    
    if (isLowStock) {
        statusBanners.push(
            <StatusBanner
                key="low-stock"
                type="warning"
                message={`Low stock alert! Current stock (${part.stock_quantity}) is at or below minimum level (${part.min_stock_level}).`}
                actions={[
                    {
                        label: 'Order More',
                        onClick: () => {
                            // Navigate to purchase order creation or show reorder dialog
                            router.visit(`/purchase-orders/create?part_id=${part.id}`);
                        }
                    }
                ]}
            />
        );
    }
    
    if (isOverStock) {
        statusBanners.push(
            <StatusBanner
                key="over-stock"
                type="info"
                message={`Stock level (${part.stock_quantity}) has reached maximum capacity (${part.max_stock_level}). Consider reviewing inventory.`}
            />
        );
    }

    const handleAddStock = () => {
        const quantity = prompt('Enter quantity to add:');
        if (quantity && !isNaN(parseInt(quantity))) {
            router.post('/inventory/adjust', {
                part_id: part.id,
                quantity: parseInt(quantity),
                type: 'in',
                notes: 'Manual stock adjustment'
            });
        } else if (quantity) {
            alert('Please enter a valid number');
        }
    };

    const handleRemoveStock = () => {
        const quantity = prompt('Enter quantity to remove:');
        if (quantity && !isNaN(parseInt(quantity))) {
            if (parseInt(quantity) > part.stock_quantity) {
                alert(`Cannot remove more than current stock (${part.stock_quantity})`);
                return;
            }
            router.post('/inventory/adjust', {
                part_id: part.id,
                quantity: parseInt(quantity),
                type: 'out',
                notes: 'Manual stock adjustment'
            });
        } else if (quantity) {
            alert('Please enter a valid number');
        }
    };

    return (
        <AppLayout>
            <Head title={`${part.name} - Transactions`} />

            <ShowPageLayout
                title={part.name}
                subtitle={`Part #: ${part.part_number} | Current Stock: ${part.stock_quantity || 0} ${part.unit || 'units'}`}
                backUrl="/inventory"
                statusBanners={statusBanners}
                actions={[
                    {
                        label: "Edit Part",
                        href: `/parts/${part.id}/edit`,
                        icon: <Edit className="h-4 w-4" />,
                        variant: "outline"
                    },
                    {
                        label: "Add Stock",
                        onClick: handleAddStock,
                        icon: <TrendingUp className="h-4 w-4" />,
                        variant: "default"
                    },
                    {
                        label: "Remove Stock",
                        onClick: handleRemoveStock,
                        icon: <TrendingDown className="h-4 w-4" />,
                        variant: "outline"
                    }
                ]}
            >
                {/* Stock Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <ShowPageCard title="Current Stock">
                        <div className="text-3xl font-bold dark:text-gray-100">
                            {part.stock_quantity || 0}
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            {part.unit || 'units'}
                        </p>
                    </ShowPageCard>
                    
                    <ShowPageCard title="Minimum Level">
                        <div className="text-3xl font-bold dark:text-gray-100">
                            {part.min_stock_level || 0}
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Reorder at or below this level
                        </p>
                    </ShowPageCard>
                    
                    <ShowPageCard title="Maximum Level">
                        <div className="text-3xl font-bold dark:text-gray-100">
                            {part.max_stock_level || 0}
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Maximum recommended stock
                        </p>
                    </ShowPageCard>
                    
                    <ShowPageCard title="Total Value">
                        <div className="text-3xl font-bold dark:text-gray-100">
                            ${formatCurrency((part.stock_quantity || 0) * (part.cost || 0))}
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            At ${formatCurrency(part.cost)} per {part.unit || 'unit'}
                        </p>
                    </ShowPageCard>
                </div>

                {/* Part Details Card */}
                <ShowPageCard title="Part Details">
                    <InfoGrid
                        items={[
                            { label: "Part Number", value: part.part_number, copyable: true },
                            { label: "Category", value: (part as any).category || 'Uncategorized' },
                            { label: "Location", value: (part as any).location || 'Not specified' },
                            { label: "Supplier", value: (part as any).supplier || 'Not specified' },
                            { label: "Unit Cost", value: `$${formatCurrency(part.cost)}` },
                            { label: "Unit", value: part.unit || 'each' }
                        ]}
                        columns={2}
                    />
                </ShowPageCard>

                {/* Transaction History Card */}
                <ShowPageCard title="Transaction History">
                    <div className="overflow-x-auto">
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
                                {transactions.data.length > 0 ? (
                                    transactions.data.map((transaction) => (
                                        <TableRow key={transaction.id}>
                                            <TableCell className="dark:text-gray-300">
                                                {new Date(transaction.created_at).toLocaleDateString()}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center space-x-2">
                                                    {getTransactionIcon(transaction.type)}
                                                    {getTransactionBadge(transaction.type)}
                                                </div>
                                            </TableCell>
                                            <TableCell className={transaction.type === 'in' 
                                                ? 'text-green-600 dark:text-green-400 font-bold' 
                                                : 'text-red-600 dark:text-red-400 font-bold'
                                            }>
                                                {transaction.type === 'in' ? '+' : '-'}{Math.abs(transaction.quantity)}
                                            </TableCell>
                                            <TableCell className="dark:text-gray-300">
                                                {transaction.unit_price ? `$${formatCurrency(transaction.unit_price)}` : '-'}
                                            </TableCell>
                                            <TableCell>
                                                {transaction.reference_type ? (
                                                    <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                                                        {transaction.reference_type}: #{transaction.reference_id}
                                                    </Badge>
                                                ) : '-'}
                                            </TableCell>
                                            <TableCell className="max-w-xs truncate dark:text-gray-300">
                                                {transaction.notes || '-'}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center text-muted-foreground dark:text-gray-400 py-8">
                                            No transactions found for this part.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    {transactions.total > 0 && (
                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-sm text-muted-foreground dark:text-gray-400">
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
                                <span className="text-sm text-muted-foreground dark:text-gray-400 px-2 py-1">
                                    Page {transactions.current_page} of {transactions.last_page}
                                </span>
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
                    )}
                </ShowPageCard>

                {/* Notes Card */}
                {(part as any).notes && (
                    <ShowPageCard title="Notes">
                        <p className="whitespace-pre-wrap dark:text-gray-300">{(part as any).notes}</p>
                    </ShowPageCard>
                )}
            </ShowPageLayout>
        </AppLayout>
    );
}