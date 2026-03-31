import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status-badge';

// Import receipt-specific components
import { RECEIPT_STATUS_CONFIG, ReceiptStatus } from '@/components/receipts/receipt-status-config';
import { ReceiptSummaryCards } from '@/components/receipts/receipt-summary-cards';
import { ReceiptGridView } from '@/components/receipts/receipt-grid-view';
import { ReceiptListView } from '@/components/receipts/receipt-list-view';
import { getReceiptFilterOptions } from '@/components/receipts/receipt-filters';

interface ReceiptItem {
    id: number;
    receipt_number: string;
    type: 'sale' | 'service' | 'job' | 'estimate';
    status: string;
    date: string;
    customer_name: string;
    total: number;
    items_count: number;
}

interface Props extends PageProps {
    receipts: {
        data: ReceiptItem[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search?: string;
        type?: string;
        status?: string;
        date_from?: string;
        date_to?: string;
    };
    summary?: {
        total_receipts: number;
        total_sales: number;
        paid_count: number;
        pending_count: number;
    };
}

const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export default function ReceiptsIndex({ receipts, filters, summary }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [typeFilter, setTypeFilter] = useState(filters.type || 'all');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [dateRange, setDateRange] = useState({
        from: filters.date_from || '',
        to: filters.date_to || '',
    });
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('receipts-view', 'list');

    const getStatusBadge = (status: string) => {
        const config = RECEIPT_STATUS_CONFIG[status as ReceiptStatus] || RECEIPT_STATUS_CONFIG.draft;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (status: string) => {
        const config = RECEIPT_STATUS_CONFIG[status as ReceiptStatus] || RECEIPT_STATUS_CONFIG.draft;
        return <StatusBadge status={status} config={config} variant="pill" />;
    };

    const handlePageChange = (page: number) => {
        handleFilterChange({ page });
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                handleFilterChange();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search, filters.search]);

    const handleFilterChange = (additionalParams = {}) => {
        setIsSearching(true);
        const params: any = {
            search: search || undefined,
            type: typeFilter !== 'all' ? typeFilter : undefined,
            status: statusFilter !== 'all' ? statusFilter : undefined,
            date_from: dateRange.from || undefined,
            date_to: dateRange.to || undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/receipts', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleTypeChange = (value: string) => {
        setTypeFilter(value);
        handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleDateChange = (key: 'from' | 'to', value: string) => {
        setDateRange(prev => ({ ...prev, [key]: value }));
        handleFilterChange({ [key === 'from' ? 'date_from' : 'date_to']: value || undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setTypeFilter('all');
        setStatusFilter('all');
        setDateRange({ from: '', to: '' });
        router.get('/receipts', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        typeFilter !== 'all' && 'type',
        statusFilter !== 'all' && 'status',
        dateRange.from && 'date_from',
        dateRange.to && 'date_to',
    ].filter(Boolean).length;

    const handleView = (id: number) => {
        router.get(`/receipts/${id}`);
    };

    const handlePrint = (id: number) => {
        router.get(`/receipts/${id}/print`);
    };

    const handleDownload = (id: number) => {
        router.get(`/receipts/${id}/pdf`);
    };

    const handleDuplicate = (id: number) => {
        router.post(`/receipts/${id}/duplicate`);
    };

    const handleEmail = (id: number) => {
        router.get(`/receipts/${id}/email`);
    };

    const filterOptions = getReceiptFilterOptions();

    if (!receipts || !receipts.data) {
        return (
            <AppLayout>
                <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                    <Loader2 className="h-8 w-8 animate-spin text-gray-500 dark:text-gray-400" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <Head title="Receipts" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Receipts"
                    description="View and manage all receipts and transactions"
                    createButton={{
                        href: '/receipts/create',
                        label: 'New Receipt',
                        mobileLabel: 'New',
                        icon: <Plus className="h-4 w-4" />,
                    }}
                />

                {/* Summary Cards */}
                <ReceiptSummaryCards summary={summary} />

                {/* Main Data Table */}
                <DataTableLayout
                    title="All Receipts"
                    searchPlaceholder="Search by receipt #, customer..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        type: typeFilter,
                        status: statusFilter,
                        date_from: dateRange.from,
                        date_to: dateRange.to,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'type') {
                            setTypeFilter(value);
                            handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'status') {
                            setStatusFilter(value);
                            handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'date_from' || key === 'date_to') {
                            handleDateChange(key === 'date_from' ? 'from' : 'to', value);
                        }
                    }}
                    onClearFilters={clearFilters}
                    activeFiltersCount={activeFiltersCount}
                    isSearching={isSearching}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                >
                    {/* Grid View */}
                    {viewMode === 'grid' && (
                        <ReceiptGridView
                            receipts={receipts.data}
                            onView={handleView}
                            onPrint={handlePrint}
                            onDownload={handleDownload}
                            onDuplicate={handleDuplicate}
                            onEmail={handleEmail}
                            getStatusPill={getStatusPill}
                            formatCurrency={formatCurrency}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <ReceiptListView
                            receipts={receipts.data}
                            onView={handleView}
                            onPrint={handlePrint}
                            onDownload={handleDownload}
                            onDuplicate={handleDuplicate}
                            onEmail={handleEmail}
                            getStatusBadge={getStatusBadge}
                            formatCurrency={formatCurrency}
                            activeFiltersCount={activeFiltersCount}
                            onClearFilters={clearFilters}
                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={receipts.current_page}
                        lastPage={receipts.last_page}
                        total={receipts.total}
                        from={receipts.from}
                        to={receipts.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}