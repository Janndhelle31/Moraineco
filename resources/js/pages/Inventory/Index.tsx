import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Download, Loader2, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { StatusGrid } from '@/components/layouts/index/status-grid';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status-badge';

// Import inventory-specific components
import { INVENTORY_STATUS_CONFIG, InventoryStatus } from '@/components/inventory/inventory-status-config';
import { InventorySummaryCards } from '@/components/inventory/inventory-summary-cards';
import { InventoryGridView } from '@/components/inventory/inventory-grid-view';
import { InventoryListView } from '@/components/inventory/inventory-list-view';
import { ReorderSuggestions } from '@/components/inventory/reorder-suggestions';
import { getInventoryFilterOptions } from '@/components/inventory/inventory-filters';

interface PartWithExtras {
    id: number;
    name: string;
    part_number?: string;
    manufacturer?: string;
    category?: string;
    stock_quantity: number;
    min_stock_level?: number;
    max_stock_level?: number;
    price?: number;
    stock_value?: number;
    location?: string;
    monthly_usage?: number;
    yearly_usage?: number;
    lead_time_days?: number;
    reorder_point?: number;
    economic_order_quantity?: number;
    last_ordered_date?: string;
}

interface InventoryIndexProps extends PageProps {
    parts: {
        data: PartWithExtras[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    summary: {
        total_parts: number;
        total_value: number;
        low_stock_count: number;
        out_of_stock_count: number;
        overstock_count: number;
        reorder_suggestions: Array<{
            part: PartWithExtras;
            current_stock: number;
            suggested_order: number;
            estimated_cost: number;
            priority: 'high' | 'medium' | 'low';
        }>;
    };
    filters: {
        search?: string;
        category?: string;
        stock_status?: string;
        location?: string;
    };
    statusCounts?: {
        in_stock: number;
        low_stock: number;
        out_of_stock: number;
        overstock: number;
        reorder: number;
    };
    categories?: Array<{ value: string; label: string }>;
    locations?: Array<{ value: string; label: string }>;
}

// Helper function to safely format currency
const formatCurrency = (value: any): string => {
    if (value === null || value === undefined) return '0.00';
    const num = Number(value);
    return isNaN(num) ? '0.00' : num.toFixed(2);
};

// Helper function to safely get stock status
const getStockStatus = (part: PartWithExtras): InventoryStatus => {
    if (part.stock_quantity <= 0) {
        return 'out_of_stock';
    }
    if (part.stock_quantity <= (part.min_stock_level || 0)) {
        return 'low_stock';
    }
    if (part.stock_quantity >= (part.max_stock_level || 9999)) {
        return 'overstock';
    }
    if (part.reorder_point && part.stock_quantity <= part.reorder_point) {
        return 'reorder';
    }
    return 'in_stock';
};

const getStockTrend = (part: PartWithExtras) => {
    if (part.monthly_usage && part.stock_quantity) {
        const monthsOfStock = part.stock_quantity / part.monthly_usage;
        if (monthsOfStock > 6) {
            return { icon: TrendingUp, color: 'text-blue-500 dark:text-blue-400', label: 'High stock' };
        } else if (monthsOfStock < 1) {
            return { icon: TrendingDown, color: 'text-amber-500 dark:text-amber-400', label: 'Low stock' };
        }
    }
    return { icon: Minus, color: 'text-gray-500 dark:text-gray-400', label: 'Stable' };
};

export default function InventoryIndex({ 
    parts, 
    summary, 
    filters, 
    statusCounts, 
    categories = [], 
    locations = [] 
}: InventoryIndexProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [categoryFilter, setCategoryFilter] = useState(filters.category || 'all');
    const [stockStatusFilter, setStockStatusFilter] = useState(filters.stock_status || 'all');
    const [locationFilter, setLocationFilter] = useState(filters.location || 'all');
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('inventory-view', 'list');

    // Helper functions
    const getStatusBadge = (part: PartWithExtras) => {
        const status = getStockStatus(part);
        const config = INVENTORY_STATUS_CONFIG[status] || INVENTORY_STATUS_CONFIG.in_stock;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (part: PartWithExtras) => {
        const status = getStockStatus(part);
        const config = INVENTORY_STATUS_CONFIG[status] || INVENTORY_STATUS_CONFIG.in_stock;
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
    }, [search, filters.search]);

    const handleFilterChange = (additionalParams = {}) => {
        setIsSearching(true);
        const params: any = {
            search: search || undefined,
            category: categoryFilter !== 'all' ? categoryFilter : undefined,
            stock_status: stockStatusFilter !== 'all' ? stockStatusFilter : undefined,
            location: locationFilter !== 'all' ? locationFilter : undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/inventory', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleCategoryChange = (value: string) => {
        setCategoryFilter(value);
        handleFilterChange({ category: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleStockStatusChange = (value: string) => {
        setStockStatusFilter(value);
        handleFilterChange({ stock_status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleLocationChange = (value: string) => {
        setLocationFilter(value);
        handleFilterChange({ location: value !== 'all' ? value : undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setCategoryFilter('all');
        setStockStatusFilter('all');
        setLocationFilter('all');
        router.get('/inventory', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        categoryFilter !== 'all' && 'category',
        stockStatusFilter !== 'all' && 'stock_status',
        locationFilter !== 'all' && 'location',
    ].filter(Boolean).length;

    // Action handlers
    const handleViewTransactions = (partId: number) => {
        router.get(`/inventory/part-transactions/${partId}`);
    };

    const handleEdit = (partId: number) => {
        router.get(`/parts/${partId}/edit`);
    };

    const handleDuplicate = (partId: number) => {
        router.post(`/parts/${partId}/duplicate`);
    };

    const handleReorder = (partId: number) => {
        router.post(`/inventory/reorder/${partId}`);
    };

    const handleAdjustStock = (partId: number) => {
        router.get(`/inventory/adjust/${partId}`);
    };

    const handlePrintLabel = (partId: number) => {
        router.get(`/inventory/print-label/${partId}`);
    };

    const handleExport = () => {
        router.get('/inventory/export', { ...filters });
    };

    const filterOptions = getInventoryFilterOptions(categories, locations);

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
            <Head title="Inventory Management" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Inventory Management"
                    description="Track and manage parts inventory, stock levels, and reorder points"
                    actions={
                        <Button variant="outline" onClick={handleExport} className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700">
                            <Download className="mr-2 h-4 w-4" />
                            <span className="hidden sm:inline">Export</span>
                        </Button>
                    }
                    createButton={{
                        href: '/parts/create',
                        label: 'Add Part',
                        mobileLabel: 'Add',
                    }}
                />

                {/* Summary Cards */}
                <InventorySummaryCards summary={summary} />

                {/* Stock Status Cards */}
                {statusCounts && (
                    <StatusGrid
                        statusConfigs={INVENTORY_STATUS_CONFIG}
                        counts={statusCounts}
                        activeStatus={stockStatusFilter !== 'all' ? stockStatusFilter : undefined}
                        onStatusClick={handleStockStatusChange}
                    />
                )}

                {/* Main Inventory Table */}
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
                        location: locationFilter,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'category') {
                            setCategoryFilter(value);
                            handleFilterChange({ category: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'stock_status') {
                            setStockStatusFilter(value);
                            handleFilterChange({ stock_status: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'location') {
                            setLocationFilter(value);
                            handleFilterChange({ location: value !== 'all' ? value : undefined, page: 1 });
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
                        <InventoryGridView
                            parts={parts.data}
                            onViewTransactions={handleViewTransactions}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onReorder={handleReorder}
                            onAdjustStock={handleAdjustStock}
                            onPrintLabel={handlePrintLabel}
                            getStatusPill={getStatusPill}
                            getStockStatus={getStockStatus}
                            formatCurrency={formatCurrency}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <InventoryListView
                            parts={parts.data}
                            onViewTransactions={handleViewTransactions}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onReorder={handleReorder}
                            onAdjustStock={handleAdjustStock}
                            onPrintLabel={handlePrintLabel}
                            getStatusBadge={getStatusBadge}
                            getStockStatus={getStockStatus}
                            getStockTrend={getStockTrend}
                            formatCurrency={formatCurrency}
                            activeFiltersCount={activeFiltersCount}
                            onClearFilters={clearFilters}
                        />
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

                {/* Reorder Suggestions */}
                <ReorderSuggestions
                    suggestions={summary.reorder_suggestions}
                    onReorder={handleReorder}
                    formatCurrency={formatCurrency}
                />
            </div>
        </AppLayout>
    );
}