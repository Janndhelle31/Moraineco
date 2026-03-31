import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
    Edit, 
    Package, 
    DollarSign, 
    Truck,
    History,
    AlertTriangle,
    Plus,
    Minus,
    TrendingUp,
    TrendingDown,
    Info
} from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner,
    HistoryList
} from '@/components/layouts/show';

interface PartsShowProps extends PageProps {
    part: Part & {
        inventory_transactions?: Array<{
            id: number;
            type: string;
            quantity: number;
            created_at: string;
            notes: string;
        }>;
    };
}

export default function PartsShow({ part }: PartsShowProps) {
    // Helper functions to safely format numbers
    const formatCurrency = (value: any): string => {
        const num = parseFloat(value);
        if (isNaN(num)) return '0.00';
        return num.toFixed(2);
    };

    const calculateProfitMargin = (price: any, cost: any): string => {
        const priceNum = parseFloat(price);
        const costNum = parseFloat(cost);
        
        if (isNaN(priceNum) || isNaN(costNum) || costNum === 0) return '0.0';
        
        return ((priceNum - costNum) / costNum * 100).toFixed(1);
    };

    const calculateProfit = (price: any, cost: any): string => {
        const priceNum = parseFloat(price);
        const costNum = parseFloat(cost);
        
        if (isNaN(priceNum) || isNaN(costNum)) return '0.00';
        
        return (priceNum - costNum).toFixed(2);
    };

    const calculateStockValue = (quantity: number, cost: any): string => {
        const costNum = parseFloat(cost);
        if (isNaN(costNum)) return '0.00';
        
        return (quantity * costNum).toFixed(2);
    };

    const handleAdjustStock = () => {
        const quantity = prompt('Enter quantity to add/remove (use negative for removal):');
        if (quantity) {
            const numQuantity = parseInt(quantity);
            if (isNaN(numQuantity)) return;
            
            const type = numQuantity > 0 ? 'in' : 'out';
            
            router.post('/inventory/adjust', {
                part_id: part.id,
                quantity: Math.abs(numQuantity),
                type: type,
                notes: 'Manual adjustment from part page'
            });
        }
    };

    // Check stock status
    const isLowStock = part.stock_quantity <= part.min_stock_level;
    const isOutOfStock = part.stock_quantity === 0;
    const isOverStock = part.max_stock_level && part.stock_quantity >= part.max_stock_level;

    // Prepare status banners
    const statusBanners: React.ReactNode[] = [];
    
    if (isOutOfStock) {
        statusBanners.push(
            <StatusBanner
                key="out-of-stock"
                type="error"
                message={`This part is out of stock! Minimum level is ${part.min_stock_level}.`}
                actions={[
                    {
                        label: 'Order More',
                        onClick: () => {
                            router.visit(`/purchase-orders/create?part_id=${part.id}`);
                        }
                    },
                    {
                        label: 'Adjust Stock',
                        onClick: handleAdjustStock
                    }
                ]}
            />
        );
    } else if (isLowStock) {
        statusBanners.push(
            <StatusBanner
                key="low-stock"
                type="warning"
                message={`Low stock alert! Current stock (${part.stock_quantity}) is below minimum level (${part.min_stock_level}).`}
                actions={[
                    {
                        label: 'Order More',
                        onClick: () => {
                            router.visit(`/purchase-orders/create?part_id=${part.id}`);
                        }
                    },
                    {
                        label: 'Adjust Stock',
                        onClick: handleAdjustStock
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
                message={`Stock level (${part.stock_quantity}) has reached maximum capacity (${part.max_stock_level}). Consider reviewing inventory levels.`}
            />
        );
    }

    // Prepare transaction history for HistoryList
    const historyItems = (part.inventory_transactions || []).map((transaction) => ({
        id: transaction.id,
        icon: transaction.type === 'in' ? 
            <TrendingUp className="h-5 w-5 text-green-500" /> :
            <TrendingDown className="h-5 w-5 text-red-500" />,
        title: transaction.type === 'in' ? 'Stock Added' : 'Stock Removed',
        subtitle: new Date(transaction.created_at).toLocaleString(),
        metadata: transaction.notes,
        status: transaction.type === 'in' ? 'completed' : 'pending',
        statusColor: transaction.type === 'in' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
        date: new Date(transaction.created_at).toLocaleDateString(),
        actions: [
            {
                label: 'Details',
                onClick: () => {
                    // Navigate to transaction details
                    router.visit(`/inventory/transactions/${transaction.id}`);
                },
                variant: 'ghost' as const
            }
        ]
    }));

    return (
        <AppLayout>
            <Head title={part.name} />

            <ShowPageLayout
                title={part.name}
                subtitle={`Part #: ${part.part_number} | OEM: ${part.oem_number || 'N/A'} | Stock: ${part.stock_quantity} ${part.unit || 'units'}`}
                backUrl="/parts"
                statusBanners={statusBanners}
                actions={[
                    {
                        label: "Adjust Stock",
                        onClick: handleAdjustStock,
                        icon: <Package className="h-4 w-4" />,
                        variant: "outline"
                    },
                    {
                        label: "Edit Part",
                        href: `/parts/${part.id}/edit`,
                        icon: <Edit className="h-4 w-4" />
                    }
                ]}
            >
                {/* Stock Information Grid */}
                <div className="grid gap-6 md:grid-cols-3">
                    <ShowPageCard title="Stock Information">
                        <InfoGrid
                            items={[
                                { 
                                    label: "Current Stock", 
                                    value: part.stock_quantity,
                                    className: isLowStock ? 'text-yellow-600 dark:text-yellow-400 font-bold' : ''
                                },
                                { label: "Minimum Level", value: part.min_stock_level },
                                { label: "Maximum Level", value: part.max_stock_level || 'Not set' },
                                { label: "Location", value: part.location || 'Not specified' },
                                { label: "Unit", value: part.unit || 'each' }
                            ]}
                            columns={1}
                        />
                    </ShowPageCard>

                    <ShowPageCard title="Pricing">
                        <InfoGrid
                            items={[
                                { label: "Cost Price", value: `$${formatCurrency(part.cost)}` },
                                { label: "Selling Price", value: `$${formatCurrency(part.price)}` },
                                { 
                                    label: "Profit Margin", 
                                    value: (
                                        <span className="text-green-600 dark:text-green-400">
                                            ${calculateProfit(part.price, part.cost)} 
                                            ({calculateProfitMargin(part.price, part.cost)}%)
                                        </span>
                                    )
                                },
                                { label: "Stock Value", value: `$${calculateStockValue(part.stock_quantity, part.cost)}` }
                            ]}
                            columns={1}
                        />
                    </ShowPageCard>

                    <ShowPageCard title="Vehicle Compatibility">
                        {part.vehicle_make ? (
                            <InfoGrid
                                items={[
                                    { label: "Make", value: part.vehicle_make },
                                    { label: "Model", value: part.vehicle_model || 'All Models' },
                                    ...(part.vehicle_year_from || part.vehicle_year_to ? [{
                                        label: "Years",
                                        value: `${part.vehicle_year_from || 'Any'} - ${part.vehicle_year_to || 'Any'}`
                                    }] : [])
                                ]}
                                columns={1}
                            />
                        ) : (
                            <p className="text-muted-foreground dark:text-gray-400">Universal Part - Compatible with all vehicles</p>
                        )}
                    </ShowPageCard>
                </div>

                {/* Tabs for additional information */}
                <div className="space-y-4">
                    <Tabs defaultValue="transactions" className="space-y-4">
                        <TabsList className="dark:bg-gray-800">
                            <TabsTrigger value="transactions" className="dark:data-[state=active]:bg-gray-700">
                                <History className="mr-2 h-4 w-4" />
                                Transaction History
                            </TabsTrigger>
                            <TabsTrigger value="details" className="dark:data-[state=active]:bg-gray-700">
                                <Info className="mr-2 h-4 w-4" />
                                Part Details
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="transactions">
                            <ShowPageCard title="Stock Movements">
                                <HistoryList
                                    items={historyItems}
                                    emptyMessage="No transaction history available for this part."
                                    emptyIcon={<Package className="h-12 w-12 text-muted-foreground" />}
                                />
                                {part.inventory_transactions && part.inventory_transactions.length > 0 && (
                                    <div className="mt-4 text-center">
                                        <Button variant="outline" asChild>
                                            <Link href={`/inventory/part-transactions/${part.id}`}>
                                                View All Transactions
                                            </Link>
                                        </Button>
                                    </div>
                                )}
                            </ShowPageCard>
                        </TabsContent>

                        <TabsContent value="details">
                            <ShowPageCard title="Part Details">
                                <div className="space-y-6">
                                    <InfoGrid
                                        items={[
                                            { label: "Manufacturer", value: part.manufacturer },
                                            { label: "Category", value: part.category?.replace('_', ' ') || 'Uncategorized' },
                                            { label: "Part Number", value: part.part_number, copyable: true },
                                            { label: "OEM Number", value: part.oem_number || 'N/A', copyable: true }
                                        ]}
                                        columns={2}
                                    />
                                    
                                    {part.description && (
                                        <div>
                                            <h4 className="text-sm font-medium text-muted-foreground dark:text-gray-400 mb-2">Description</h4>
                                            <p className="text-sm dark:text-gray-300">{part.description}</p>
                                        </div>
                                    )}
                                    
                                    {part.notes && (
                                        <div>
                                            <h4 className="text-sm font-medium text-muted-foreground dark:text-gray-400 mb-2">Notes</h4>
                                            <p className="text-sm whitespace-pre-wrap dark:text-gray-300">{part.notes}</p>
                                        </div>
                                    )}
                                </div>
                            </ShowPageCard>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Quick Actions Card - Only show if there are additional actions needed */}
                {(part.inventory_transactions && part.inventory_transactions.length > 0) && (
                    <ShowPageCard title="Quick Actions">
                        <div className="flex flex-wrap gap-4">
                            <Button variant="outline" asChild>
                                <Link href={`/inventory/part-transactions/${part.id}`}>
                                    <History className="mr-2 h-4 w-4" />
                                    Full Transaction History
                                </Link>
                            </Button>
                            {part.manufacturer && (
                                <Button variant="outline" asChild>
                                    <Link href={`/parts?manufacturer=${part.manufacturer}`}>
                                        <Package className="mr-2 h-4 w-4" />
                                        View Other {part.manufacturer} Parts
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </ShowPageCard>
                )}
            </ShowPageLayout>
        </AppLayout>
    );
}