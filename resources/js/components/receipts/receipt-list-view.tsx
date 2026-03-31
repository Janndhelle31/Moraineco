import { Search } from 'lucide-react';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { getReceiptTableColumns } from './receipt-table-columns';
import { JSX } from 'react';

// Use the same ReceiptItem type that matches the one in receipt-table-columns.tsx
interface ReceiptItem {
    id: number;
    receipt_number: string;
    type: 'sale' | 'service' | 'job' | 'estimate';  // Change from string to literal union type
    status: string;
    date: string;
    customer_name: string;
    total: number;
    items_count: number;
}

interface ReceiptListViewProps {
    receipts: ReceiptItem[];
    onView: (id: number) => void;
    onPrint: (id: number) => void;
    onDownload: (id: number) => void;
    onDuplicate: (id: number) => void;
    onEmail: (id: number) => void;
    getStatusBadge: (status: string) => JSX.Element;
    formatCurrency: (amount: number) => string;
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function ReceiptListView({
    receipts,
    onView,
    onPrint,
    onDownload,
    onDuplicate,
    onEmail,
    getStatusBadge,
    formatCurrency,
    activeFiltersCount,
    onClearFilters,
}: ReceiptListViewProps) {
    const columns = getReceiptTableColumns({
        onView,
        onPrint,
        onDownload,
        onDuplicate,
        onEmail,
        getStatusBadge,
        formatCurrency,
    });

    return (
        <DataTableMobile
            data={receipts}
            columns={columns}
            keyExtractor={(receipt) => receipt.id}
            onRowClick={(receipt) => onView(receipt.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No receipts found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Create your first receipt to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={onClearFilters}
                />
            }
        />
    );
}