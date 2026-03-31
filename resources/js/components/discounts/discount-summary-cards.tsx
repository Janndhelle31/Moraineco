import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tag, CheckCircle2, ShoppingCart, XCircle } from 'lucide-react';

interface DiscountSummaryCardsProps {
    summary: {
        total_discounts: number;
        active_discounts: number;
        upcoming_discounts: number;
        expired_discounts: number;
        total_uses: number;
        total_savings?: number;
    };
}

export function DiscountSummaryCards({ summary }: DiscountSummaryCardsProps) {
    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Total Discounts
                    </CardTitle>
                    <Tag className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {summary.total_discounts || 0}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {summary.active_discounts || 0} active
                    </p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Active Discounts
                    </CardTitle>
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {summary.active_discounts || 0}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {summary.upcoming_discounts || 0} upcoming
                    </p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Total Uses
                    </CardTitle>
                    <ShoppingCart className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {summary.total_uses || 0}
                    </div>
                    {summary.total_savings && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Saved: ${summary.total_savings.toLocaleString()}
                        </p>
                    )}
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Expired/Used Up
                    </CardTitle>
                    <XCircle className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                        {summary.expired_discounts || 0}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Need review
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}