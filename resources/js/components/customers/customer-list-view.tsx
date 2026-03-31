import { Search } from 'lucide-react';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { getCustomerTableColumns } from './customer-table-columns';
import { JSX } from 'react';

interface CustomerWithCounts {
    id: number;
    name: string;
    email: string;
    type: string;
    company?: string;
    phone: string;
    city?: string;
    state?: string;
    vehicles_count?: number;
    jobs_count?: number;
    last_visit?: string;
}

interface CustomerListViewProps {
    customers: CustomerWithCounts[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onViewVehicles: (id: number) => void;
    onViewJobs: (id: number) => void;
    onSendEmail: (id: number) => void;
    onPrintDetails: (id: number) => void;
    onExportData: (id: number) => void;
    getTypeBadge: (type: string) => JSX.Element;
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function CustomerListView({
    customers,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onViewVehicles,
    onViewJobs,
    onSendEmail,
    onPrintDetails,
    onExportData,
    getTypeBadge,
    activeFiltersCount,
    onClearFilters,
}: CustomerListViewProps) {
    const columns = getCustomerTableColumns({
        onView,
        onEdit,
        onDuplicate,
        onDelete,
        onViewVehicles,
        onViewJobs,
        onSendEmail,
        onPrintDetails,
        onExportData,
        getTypeBadge,
    });

    return (
        <DataTableMobile
            data={customers}
            columns={columns}
            keyExtractor={(customer) => customer.id}
            onRowClick={(customer) => onView(customer.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No customers found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Add your first customer to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={onClearFilters}
                />
            }
        />
    );
}