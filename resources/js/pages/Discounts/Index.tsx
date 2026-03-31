// pages/discounts/index.tsx
import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';  // Remove Discount import if not needed elsewhere
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { Switch } from '@/components/ui/switch';
import { StatusBadge } from '@/components/ui/status-badge';

// Import discount-specific components and types
import { 
    DiscountSummaryCards,
    DiscountStatusGrid,
    DiscountGridView,
    DiscountListView,
    useDiscountFilters,
    getDiscountFilterOptions,
    getDiscountValidity,
    DISCOUNT_TYPE_CONFIG,
    APPLIES_TO_CONFIG,
    VALIDITY_CONFIG,
    DiscountWithExtras  // Import from config
} from '@/components/discounts';

interface DiscountsProps extends PageProps {
    discounts: {
        data: DiscountWithExtras[];  // Use imported type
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
        applies_to?: string;
        validity_status?: string;
        is_active?: boolean;
    };
    summary?: {
        total_discounts: number;
        active_discounts: number;
        upcoming_discounts: number;
        expired_discounts: number;
        total_uses: number;
        total_savings?: number;
    };
}

export default function DiscountsIndex({ discounts, filters, summary }: DiscountsProps) {
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('discounts-view', 'list');
    const [isSearching, setIsSearching] = useState(false);
    
    const {
        search,
        setSearch,
        typeFilter,
        setTypeFilter,
        appliesToFilter,
        setAppliesToFilter,
        validityFilter,
        setValidityFilter,
        showInactive,
        setShowInactive,
        activeFiltersCount,
        handleFilterChange,
        handleTypeChange,
        handleAppliesToChange,
        handleValidityChange,
        handleToggleInactive,
        clearFilters,
    } = useDiscountFilters(filters, setIsSearching);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                handleFilterChange();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search, filters.search]);

    const handlePageChange = (page: number) => {
        handleFilterChange({ page });
    };

    const filterOptions = getDiscountFilterOptions();

    if (!discounts || !discounts.data) {
        return (
            <AppLayout>
                <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                    <Loader2 className="h-8 w-8 animate-spin text-gray-500 dark:text-gray-400" />
                </div>
            </AppLayout>
        );
    }

    const summaryCounts = summary ? {
        active: summary.active_discounts || 0,
        upcoming: summary.upcoming_discounts || 0,
        expired: summary.expired_discounts || 0,
        used_up: 0,
        inactive: (summary.total_discounts || 0) - (summary.active_discounts || 0) - 
                  (summary.upcoming_discounts || 0) - (summary.expired_discounts || 0)
    } : undefined;

    return (
        <AppLayout>
            <Head title="Discounts & Pricing" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Discounts & Pricing"
                    description="Manage discount rules, promotions, and special pricing"
                    createButton={{
                        href: '/discounts/create',
                        label: 'Add Discount',
                        mobileLabel: 'Add',
                        icon: <Plus className="h-4 w-4" />,
                    }}
                />

                {/* Summary Cards */}
                {summary && <DiscountSummaryCards summary={summary} />}

                {/* Status Summary Cards */}
                {summaryCounts && (
                    <DiscountStatusGrid
                        counts={summaryCounts}
                        activeStatus={validityFilter !== 'all' ? validityFilter : undefined}
                        onStatusClick={handleValidityChange}
                    />
                )}

                {/* Main Data Table */}
                <DataTableLayout
                    title="Discount Rules"
                    searchPlaceholder="Search by name, code, description..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        type: typeFilter,
                        applies_to: appliesToFilter,
                        validity_status: validityFilter,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'type') handleTypeChange(value);
                        else if (key === 'applies_to') handleAppliesToChange(value);
                        else if (key === 'validity_status') handleValidityChange(value);
                    }}
                    onClearFilters={clearFilters}
                    activeFiltersCount={activeFiltersCount}
                    isSearching={isSearching}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    headerActions={
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500 dark:text-gray-400">Show inactive:</span>
                            <Switch
                                checked={showInactive}
                                onCheckedChange={handleToggleInactive}
                                className="data-[state=checked]:bg-emerald-500 dark:data-[state=checked]:bg-emerald-400"
                            />
                        </div>
                    }
                >
                    {/* Grid View */}
                    {viewMode === 'grid' && (
                        <DiscountGridView
                            discounts={discounts.data}
                            onView={(id) => router.get(`/discounts/${id}`)}
                            onEdit={(id) => router.get(`/discounts/${id}/edit`)}
                            onDuplicate={(id) => router.post(`/discounts/${id}/duplicate`)}
                            onDelete={(id) => {
                                if (confirm('Are you sure you want to delete this discount?')) {
                                    router.delete(`/discounts/${id}`);
                                }
                            }}
                            onToggleActive={(discount) => {
                                router.put(`/discounts/${discount.id}`, {
                                    ...discount,
                                    is_active: !discount.is_active
                                });
                            }}
                            onViewUsage={(id) => router.get(`/discounts/${id}/usage`)}
                            getValidityPill={(discount) => {
                                const status = getDiscountValidity(discount);
                                const config = VALIDITY_CONFIG[status];
                                return <StatusBadge status={status} config={config} variant="pill" />;
                            }}
                            truncateText={(text, maxLength) => {
                                if (!text) return 'N/A';
                                if (text.length <= maxLength) return text;
                                return `${text.substring(0, maxLength)}...`;
                            }}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <DiscountListView
                            discounts={discounts.data}
                            onView={(id) => router.get(`/discounts/${id}`)}
                            onEdit={(id) => router.get(`/discounts/${id}/edit`)}
                            onDuplicate={(id) => router.post(`/discounts/${id}/duplicate`)}
                            onDelete={(id) => {
                                if (confirm('Are you sure you want to delete this discount?')) {
                                    router.delete(`/discounts/${id}`);
                                }
                            }}
                            onToggleActive={(discount) => {
                                router.put(`/discounts/${discount.id}`, {
                                    ...discount,
                                    is_active: !discount.is_active
                                });
                            }}
                            onViewUsage={(id) => router.get(`/discounts/${id}/usage`)}
                            getValidityBadge={(discount) => {
                                const status = getDiscountValidity(discount);
                                const config = VALIDITY_CONFIG[status];
                                return <StatusBadge status={status} config={config} variant="badge" />;
                            }}
                            getTypeIcon={(type) => {
                                const config = DISCOUNT_TYPE_CONFIG[type as keyof typeof DISCOUNT_TYPE_CONFIG];
                                if (!config) return null;
                                const Icon = config.icon;
                                return <Icon className={`h-4 w-4 ${config.iconColor}`} />;
                            }}
                            getAppliesToIcon={(appliesTo) => {
                                const config = APPLIES_TO_CONFIG[appliesTo as keyof typeof APPLIES_TO_CONFIG];
                                if (!config) return null;
                                const Icon = config.icon;
                                return <Icon className="h-3 w-3" />;
                            }}
                            truncateText={(text, maxLength) => {
                                if (!text) return 'N/A';
                                if (text.length <= maxLength) return text;
                                return `${text.substring(0, maxLength)}...`;
                            }}
                            clearFilters={clearFilters}
                            activeFiltersCount={activeFiltersCount}
                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={discounts.current_page}
                        lastPage={discounts.last_page}
                        total={discounts.total}
                        from={discounts.from}
                        to={discounts.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}