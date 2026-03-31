// pages/Parts/Index.tsx
import { Head, router } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';
import { Loader2, Search } from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { StatusGrid } from '@/components/layouts/index/status-grid';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { EmptyState } from '@/components/ui/empty-state';
import { StatusBadge } from '@/components/ui/status-badge';

// Import parts-specific components
import { PartsGridView } from '@/components/parts/parts-grid-view';
import { PartsListView } from '@/components/parts/parts-list-view';
import { STATUS_CONFIG, PartStatus } from '@/components/parts/parts-status-config';

// Utility functions
const truncateText = (text: string | null | undefined, maxLength: number = 30): string => {
    if (!text) return 'N/A';
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
};

const formatPrice = (price: any): string => {
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) return '0.00';
    return numPrice.toFixed(2);
};

interface PartsProps extends PageProps {
    parts: {
        data: Part[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search?: string;
        category?: string;
        stock_status?: string;
        manufacturer?: string;
    };
    statusCounts?: {
        in_stock: number;
        low_stock: number;
        out_of_stock: number;
        overstock: number;
        discontinued: number;
    };
    categories?: Array<{ value: string; label: string }>;
    manufacturers?: Array<{ value: string; label: string }>;
}

export default function PartsIndex({ parts, filters, statusCounts, categories = [], manufacturers = [] }: PartsProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [categoryFilter, setCategoryFilter] = useState(filters.category || 'all');
    const [stockStatusFilter, setStockStatusFilter] = useState(filters.stock_status || 'all');
    const [manufacturerFilter, setManufacturerFilter] = useState(filters.manufacturer || 'all');
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('parts-view', 'list');

    // Helper function to determine stock status
    const getStockStatus = (part: Part): PartStatus => {
        if (part.stock_quantity <= 0) {
            return 'out_of_stock';
        }
        if (part.stock_quantity <= part.min_stock_level) {
            return 'low_stock';
        }
        if (part.stock_quantity >= part.max_stock_level) {
            return 'overstock';
        }
        return 'in_stock';
    };

    // Helper functions
    const getStatusBadge = (part: Part) => {
        const status = getStockStatus(part);
        const config = STATUS_CONFIG[status] || STATUS_CONFIG.in_stock;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (part: Part) => {
        const status = getStockStatus(part);
        const config = STATUS_CONFIG[status] || STATUS_CONFIG.in_stock;
        return <StatusBadge status={status} config={config} variant="pill" />;
    };

    const handlePageChange = (page: number) => {
        handleFilterChange({ page });
    };

    // Handle search with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                handleFilterChange();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const handleFilterChange = (additionalParams = {}) => {
        setIsSearching(true);
        const params: any = {
            search: search || undefined,
            category: categoryFilter !== 'all' ? categoryFilter : undefined,
            stock_status: stockStatusFilter !== 'all' ? stockStatusFilter : undefined,
            manufacturer: manufacturerFilter !== 'all' ? manufacturerFilter : undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/parts', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleStockStatusChange = (value: string) => {
        setStockStatusFilter(value);
        handleFilterChange({ stock_status: value !== 'all' ? value : undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setCategoryFilter('all');
        setStockStatusFilter('all');
        setManufacturerFilter('all');
        router.get('/parts', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        categoryFilter !== 'all' && 'category',
        stockStatusFilter !== 'all' && 'stock_status',
        manufacturerFilter !== 'all' && 'manufacturer',
    ].filter(Boolean).length;

    // Action handlers
    const handleView = (partId: number) => {
        router.get(`/parts/${partId}`);
    };

    const handleEdit = (partId: number) => {
        router.get(`/parts/${partId}/edit`);
    };

    const handleDuplicate = (partId: number) => {
        router.post(`/parts/${partId}/duplicate`);
    };

    const handleDelete = (partId: number) => {
        if (confirm('Are you sure you want to delete this part?')) {
            router.delete(`/parts/${partId}`);
        }
    };

    const handleReorder = (partId: number) => {
        router.post(`/parts/${partId}/reorder`);
    };

    const handlePrintLabel = (partId: number) => {
        router.get(`/parts/${partId}/print-label`);
    };

    const handleUpdateStock = (partId: number) => {
        router.get(`/parts/${partId}/update-stock`);
    };

    // Filter options for the search bar
    const filterOptions = [
        {
            key: 'category',
            label: 'Category',
            type: 'select' as const,
            options: categories.length > 0 ? categories : [
                { value: 'engine', label: 'Engine' },
                { value: 'transmission', label: 'Transmission' },
                { value: 'brakes', label: 'Brakes' },
                { value: 'suspension', label: 'Suspension' },
                { value: 'electrical', label: 'Electrical' },
                { value: 'body', label: 'Body' },
                { value: 'interior', label: 'Interior' },
                { value: 'exterior', label: 'Exterior' },
                { value: 'tools', label: 'Tools' },
                { value: 'accessories', label: 'Accessories' },
            ],
        },
        {
            key: 'stock_status',
            label: 'Stock Status',
            type: 'select' as const,
            options: Object.entries(STATUS_CONFIG).map(([value, config]) => ({
                value,
                label: config.label,
            })),
        },
        {
            key: 'manufacturer',
            label: 'Manufacturer',
            type: 'select' as const,
            options: manufacturers.length > 0 ? manufacturers : [
                { value: 'bosch', label: 'Bosch' },
                { value: 'denso', label: 'Denso' },
                { value: 'delphi', label: 'Delphi' },
                { value: 'continental', label: 'Continental' },
                { value: 'valeo', label: 'Valeo' },
                { value: 'magneti_marelli', label: 'Magneti Marelli' },
                { value: 'zf', label: 'ZF' },
                { value: 'trw', label: 'TRW' },
                { value: 'acdelco', label: 'ACDelco' },
                { value: 'mopar', label: 'Mopar' },
            ],
        },
    ];

    // Safe check for parts data
    if (!parts || !parts.data) {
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
            <Head title="Car Parts" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Car Parts"
                    description="Manage and track all car parts inventory"
                    createButton={{
                        href: '/parts/create',
                        label: 'Add Part',
                        mobileLabel: 'Add',
                    }}
                />

                {/* Status Summary Cards */}
                {statusCounts && (
                    <StatusGrid
                        statusConfigs={STATUS_CONFIG}
                        counts={statusCounts}
                        activeStatus={stockStatusFilter !== 'all' ? stockStatusFilter : undefined}
                        onStatusClick={handleStockStatusChange}
                    />
                )}

                {/* Main Data Table */}
                <DataTableLayout
                    title="Parts Inventory"
                    searchPlaceholder="Search by part #, name, manufacturer..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        category: categoryFilter,
                        stock_status: stockStatusFilter,
                        manufacturer: manufacturerFilter,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'category') {
                            setCategoryFilter(value);
                            handleFilterChange({ category: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'stock_status') {
                            setStockStatusFilter(value);
                            handleFilterChange({ stock_status: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'manufacturer') {
                            setManufacturerFilter(value);
                            handleFilterChange({ manufacturer: value !== 'all' ? value : undefined, page: 1 });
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
                        <PartsGridView
                            parts={parts.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onReorder={handleReorder}
                            onUpdateStock={handleUpdateStock}
                            onPrintLabel={handlePrintLabel}
                            onDelete={handleDelete}
                            getStockStatus={getStockStatus}
                            getStatusPill={getStatusPill}
                            formatPrice={formatPrice}
                            truncateText={truncateText}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <PartsListView
                            parts={parts.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onReorder={handleReorder}
                            onUpdateStock={handleUpdateStock}
                            onPrintLabel={handlePrintLabel}
                            onDelete={handleDelete}
                            getStockStatus={getStockStatus}
                            getStatusBadge={getStatusBadge}
                            formatPrice={formatPrice}
                            truncateText={truncateText}
                            activeFiltersCount={activeFiltersCount}
                            onClearFilters={clearFilters} columns={[]}                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={parts.current_page}
                        lastPage={parts.last_page}
                        total={parts.total}
                        from={parts.from}
                        to={parts.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}