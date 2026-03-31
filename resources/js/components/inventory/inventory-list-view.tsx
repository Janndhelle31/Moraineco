import { Search } from 'lucide-react';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { getInventoryTableColumns } from './inventory-table-columns';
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

interface InventoryListViewProps {
    parts: PartWithExtras[];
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
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function InventoryListView({
    parts,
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
    activeFiltersCount,
    onClearFilters,
}: InventoryListViewProps) {
    const columns = getInventoryTableColumns({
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
    });

    return (
        <DataTableMobile
            data={parts}
            columns={columns}
            keyExtractor={(part) => part.id}
            onRowClick={(part) => onViewTransactions(part.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No parts found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Add your first part to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={onClearFilters}
                />
            }
        />
    );
}