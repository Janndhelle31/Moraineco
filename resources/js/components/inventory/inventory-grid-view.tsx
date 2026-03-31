import { InventoryGridCard } from './inventory-grid-card';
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

interface InventoryGridViewProps {
    parts: PartWithExtras[];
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

export function InventoryGridView({
    parts,
    onViewTransactions,
    onEdit,
    onDuplicate,
    onReorder,
    onAdjustStock,
    onPrintLabel,
    getStatusPill,
    getStockStatus,
    formatCurrency,
}: InventoryGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {parts.map((part) => (
                <InventoryGridCard
                    key={part.id}
                    part={part}
                    onViewTransactions={onViewTransactions}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onReorder={onReorder}
                    onAdjustStock={onAdjustStock}
                    onPrintLabel={onPrintLabel}
                    getStatusPill={getStatusPill}
                    getStockStatus={getStockStatus}
                    formatCurrency={formatCurrency}
                />
            ))}
        </div>
    );
}