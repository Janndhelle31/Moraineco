import { Package, DollarSign, MapPin, AlertTriangle, Minus, Eye, Copy, RefreshCw, TrendingUp, Printer, MoreVertical } from 'lucide-react';
import { DataCard } from '@/components/pages/data-card';
import { truncateText } from '@/lib/utils';
import { JSX } from 'react';

interface PartWithExtras {
    id: number;
    name: string;
    part_number?: string;
    manufacturer?: string;
    stock_quantity: number;
    price?: number;
    location?: string;
    min_stock_level?: number;
}

interface InventoryGridCardProps {
    part: PartWithExtras;
    onViewTransactions: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onReorder: (id: number) => void;
    onAdjustStock: (id: number) => void;
    onPrintLabel: (id: number) => void;
    getStatusPill: (part: PartWithExtras) => JSX.Element;
    getStockStatus: (part: PartWithExtras) => string;
    formatCurrency: (value: any) => string;
}

export function InventoryGridCard({
    part,
    onViewTransactions,
    onEdit,
    onDuplicate,
    onReorder,
    onAdjustStock,
    onPrintLabel,
    getStatusPill,
    getStockStatus,
    formatCurrency,
}: InventoryGridCardProps) {
    const status = getStockStatus(part);
    
    return (
        <DataCard
            key={part.id}
            id={part.id}
            title={truncateText(part.name, 30)}
            subtitle={`${part.part_number || 'No Part #'} - ${part.manufacturer || 'Unknown'}`}
            statusBadge={getStatusPill(part)}
            metadata={[
                {
                    icon: <Package className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Stock',
                    value: `${part.stock_quantity || 0} units`,
                },
                {
                    icon: <DollarSign className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Price',
                    value: `$${formatCurrency(part.price)}`,
                },
                {
                    icon: <MapPin className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Location',
                    value: part.location || 'N/A',
                },
                {
                    icon: part.min_stock_level ? <AlertTriangle className="h-3 w-3" /> : <Minus className="h-3 w-3" />,
                    label: 'Min Stock',
                    value: part.min_stock_level?.toString() || 'Not set',
                },
            ]}
            actions={{
                view: {
                    label: 'View Transactions',
                    onClick: () => onViewTransactions(part.id),
                    icon: <Eye className="h-3 w-3" />
                },
                edit: {
                    label: 'Edit',
                    onClick: () => onEdit(part.id),
                    icon: <Package className="h-3 w-3" />
                },
                more: {
                    label: 'More Actions',
                    icon: <MoreVertical className="h-4 w-4" />,
                    items: [
                        {
                            label: 'Duplicate',
                            onClick: () => onDuplicate(part.id),
                            icon: <Copy className="h-4 w-4" />
                        },
                        ...(status === 'low_stock' || status === 'reorder' ? [
                            {
                                label: 'Reorder',
                                onClick: () => onReorder(part.id),
                                icon: <RefreshCw className="h-4 w-4" />
                            }
                        ] : []),
                        {
                            label: 'Adjust Stock',
                            onClick: () => onAdjustStock(part.id),
                            icon: <TrendingUp className="h-4 w-4" />
                        },
                        {
                            label: 'Print Label',
                            onClick: () => onPrintLabel(part.id),
                            icon: <Printer className="h-4 w-4" />
                        }
                    ]
                }
            }}
            onClick={() => onViewTransactions(part.id)}
            className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
        />
    );
}