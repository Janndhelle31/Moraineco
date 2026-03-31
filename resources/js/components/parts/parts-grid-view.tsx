// components/parts/parts-grid-view.tsx
import { Part } from '@/types';
import { DataCard } from '@/components/pages/data-card';
import { Package, DollarSign, Car, MapPin, MoreVertical, Copy, RefreshCw, Printer, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { STATUS_CONFIG } from './parts-status-config';

interface PartsGridViewProps {
    parts: Part[];
    onView: (partId: number) => void;
    onEdit: (partId: number) => void;
    onDuplicate: (partId: number) => void;
    onReorder: (partId: number) => void;
    onUpdateStock: (partId: number) => void;
    onPrintLabel: (partId: number) => void;
    onDelete: (partId: number) => void;
    getStockStatus: (part: Part) => keyof typeof STATUS_CONFIG;
    getStatusPill: (part: Part) => React.ReactNode;
    formatPrice: (price: any) => string;
    truncateText: (text: string | null | undefined, maxLength?: number) => string;
}

export function PartsGridView({
    parts,
    onView,
    onEdit,
    onDuplicate,
    onReorder,
    onUpdateStock,
    onPrintLabel,
    onDelete,
    getStockStatus,
    getStatusPill,
    formatPrice,
    truncateText,
}: PartsGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {parts.map((part) => (
                <DataCard
                    key={part.id}
                    id={part.id}
                    title={truncateText(part.name, 30)}
                    subtitle={`${part.part_number} - ${part.manufacturer}`}
                    statusBadge={getStatusPill(part)}
                    metadata={[
                        {
                            icon: <Package className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                            label: 'Stock',
                            value: `${part.stock_quantity} units`,
                        },
                        {
                            icon: <DollarSign className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                            label: 'Price',
                            value: `$${formatPrice(part.price)}`,
                        },
                        {
                            icon: <Car className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                            label: 'Vehicle',
                            value: part.vehicle_make && part.vehicle_model 
                                ? `${truncateText(part.vehicle_make, 8)} ${truncateText(part.vehicle_model, 8)}`
                                : 'Universal',
                        },
                        {
                            icon: <MapPin className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                            label: 'Location',
                            value: part.location || 'N/A',
                        },
                    ]}
                    actions={{
                        view: {
                            label: 'View Details',
                            onClick: () => onView(part.id),
                        },
                        edit: getStockStatus(part) !== 'discontinued' ? {
                            label: 'Edit',
                            onClick: () => onEdit(part.id),
                        } : undefined,
                        more: {
                            label: 'More Actions',
                            icon: <MoreVertical className="h-4 w-4" />,
                            items: [
                                {
                                    label: 'Duplicate',
                                    onClick: () => onDuplicate(part.id),
                                    icon: <Copy className="h-4 w-4" />
                                },
                                ...(getStockStatus(part) === 'low_stock' ? [
                                    {
                                        label: 'Reorder',
                                        onClick: () => onReorder(part.id),
                                        icon: <RefreshCw className="h-4 w-4" />
                                    }
                                ] : []),
                                {
                                    label: 'Update Stock',
                                    onClick: () => onUpdateStock(part.id),
                                    icon: <Package className="h-4 w-4" />
                                },
                                {
                                    label: 'Print Label',
                                    onClick: () => onPrintLabel(part.id),
                                    icon: <Printer className="h-4 w-4" />
                                },
                                {
                                    label: 'Delete',
                                    onClick: () => onDelete(part.id),
                                    icon: <Trash2 className="h-4 w-4" />,
                                    className: 'text-red-600 dark:text-red-400'
                                }
                            ]
                        }
                    }}
                    onClick={() => onView(part.id)}
                    className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
                />
            ))}
        </div>
    );
}