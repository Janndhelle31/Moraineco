import { Link } from '@inertiajs/react';
import { Package, MapPin, DollarSign, MoreVertical, Eye, Copy, RefreshCw, TrendingUp, Printer, Minus, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { truncateText } from '@/lib/utils';
import { JSX } from 'react';

interface PartWithExtras {
    id: number;
    name: string;
    part_number?: string;
    manufacturer?: string;
    category?: string;
    stock_quantity: number;
    min_stock_level?: number;
    price?: number;
    stock_value?: number;
    location?: string;
    monthly_usage?: number;
    lead_time_days?: number;
}

interface InventoryTableColumnsProps {
    onViewTransactions: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onReorder: (id: number) => void;
    onAdjustStock: (id: number) => void;
    onPrintLabel: (id: number) => void;
    getStatusBadge: (part: PartWithExtras) => JSX.Element;
    getStockStatus: (part: PartWithExtras) => string;
    getStockTrend: (part: PartWithExtras) => { icon: any; color: string; label: string };
    formatCurrency: (value: any) => string;
}

export const getInventoryTableColumns = ({
    onViewTransactions,
    onEdit,
    onDuplicate,
    onReorder,
    onAdjustStock,
    onPrintLabel,
    getStatusBadge,
    getStockStatus,
    getStockTrend,
    formatCurrency,
}: InventoryTableColumnsProps) => [
    {
        key: 'part',
        header: 'Part',
        cell: (part: PartWithExtras) => (
            <div>
                <Link href={`/parts/${part.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                    {truncateText(part.name, 25)}
                </Link>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <span className="font-mono">{truncateText(part.part_number || '', 12)}</span>
                    {part.manufacturer && (
                        <>
                            <span className="mx-1">•</span>
                            <span>{truncateText(part.manufacturer, 15)}</span>
                        </>
                    )}
                </div>
            </div>
        ),
    },
    {
        key: 'category',
        header: 'Category',
        cell: (part: PartWithExtras) => (
            <span className="capitalize text-gray-700 dark:text-gray-300">
                {part.category?.replace('_', ' ') || '-'}
            </span>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'stock',
        header: 'Stock',
        cell: (part: PartWithExtras) => {
            const status = getStockStatus(part);
            const isLowStock = status === 'low_stock' || status === 'reorder';
            const isOutOfStock = status === 'out_of_stock';
            const TrendIcon = getStockTrend(part).icon;
            
            return (
                <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                        <Package className={`h-4 w-4 ${
                            isOutOfStock ? 'text-rose-500 dark:text-rose-400' : 
                            isLowStock ? 'text-amber-500 dark:text-amber-400' : 
                            'text-gray-500 dark:text-gray-400'
                        }`} />
                        <span className={
                            isOutOfStock ? 'text-rose-600 dark:text-rose-400 font-medium' : 
                            isLowStock ? 'text-amber-600 dark:text-amber-400 font-medium' : 
                            'text-gray-700 dark:text-gray-300'
                        }>
                            {part.stock_quantity || 0}
                        </span>
                        <TrendIcon className={`h-3 w-3 ${getStockTrend(part).color} cursor-help`} />
                    </div>
                    {part.min_stock_level && (
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            Min: {part.min_stock_level}
                        </div>
                    )}
                </div>
            );
        },
        className: 'w-[120px]',
    },
    {
        key: 'status',
        header: 'Status',
        cell: (part: PartWithExtras) => (
            <div className="flex items-center">
                {getStatusBadge(part)}
            </div>
        ),
        className: 'w-[140px]',
    },
    {
        key: 'price',
        header: 'Price',
        cell: (part: PartWithExtras) => (
            <div className="space-y-1">
                <div className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-100">
                    <DollarSign className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                    ${formatCurrency(part.price)}
                </div>
                {part.stock_value && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                        Value: ${formatCurrency(part.stock_value)}
                    </div>
                )}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'location',
        header: 'Location',
        cell: (part: PartWithExtras) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <MapPin className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {part.location || '-'}
            </div>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'usage',
        header: 'Usage',
        cell: (part: PartWithExtras) => (
            <div className="space-y-1 text-sm">
                {part.monthly_usage && (
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                        Monthly: {part.monthly_usage}
                    </div>
                )}
                {part.lead_time_days && (
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                        Lead: {part.lead_time_days} days
                    </div>
                )}
            </div>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'actions',
        header: 'Actions',
        cell: (part: PartWithExtras) => {
            const status = getStockStatus(part);
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => onViewTransactions(part.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Transactions
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEdit(part.id)}>
                            <Package className="mr-2 h-4 w-4" />
                            Edit Part
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onDuplicate(part.id)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                        </DropdownMenuItem>
                        {(status === 'low_stock' || status === 'reorder') && (
                            <DropdownMenuItem onClick={() => onReorder(part.id)}>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Reorder
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => onAdjustStock(part.id)}>
                            <TrendingUp className="mr-2 h-4 w-4" />
                            Adjust Stock
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onPrintLabel(part.id)}>
                            <Printer className="mr-2 h-4 w-4" />
                            Print Label
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
        className: 'w-[80px] text-center',
    },
];