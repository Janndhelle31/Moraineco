import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, DollarSign, AlertTriangle, Archive } from 'lucide-react';

interface InventorySummaryCardsProps {
    summary: {
        total_parts: number;
        total_value: number;
        low_stock_count: number;
        out_of_stock_count: number;
    };
}

export function InventorySummaryCards({ summary }: InventorySummaryCardsProps) {
    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Parts</CardTitle>
                    <Package className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{summary.total_parts || 0}</div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Unique SKUs</p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Inventory Value</CardTitle>
                    <DollarSign className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        ${(summary.total_value || 0).toLocaleString()}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Total stock value</p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Low Stock</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        {summary.low_stock_count || 0}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Below minimum levels</p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Out of Stock</CardTitle>
                    <Archive className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                        {summary.out_of_stock_count || 0}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Need immediate attention</p>
                </CardContent>
            </Card>
        </div>
    );
}