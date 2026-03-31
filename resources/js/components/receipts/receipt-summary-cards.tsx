import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Receipt, DollarSign } from 'lucide-react';

interface ReceiptSummaryCardsProps {
    summary?: {
        total_receipts: number;
        total_sales: number;
        paid_count: number;
        pending_count: number;
        draft_count?: number;
        cancelled_count?: number;
        refunded_count?: number;
    };
}

const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export function ReceiptSummaryCards({ summary }: ReceiptSummaryCardsProps) {
    if (!summary) return null;

    const totalReceipts = summary.total_receipts ?? 0;
    const totalSales = summary.total_sales ?? 0;
    const paidCount = summary.paid_count ?? 0;
    const pendingCount = summary.pending_count ?? 0;

    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Total Receipts
                    </CardTitle>
                    <Receipt className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {totalReceipts.toLocaleString()}
                    </div>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Total Sales
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(totalSales)}
                    </div>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Paid
                    </CardTitle>
                    <Receipt className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {paidCount.toLocaleString()}
                    </div>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Pending
                    </CardTitle>
                    <Receipt className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        {pendingCount.toLocaleString()}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}