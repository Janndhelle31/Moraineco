import { Head, router } from '@inertiajs/react';
import { PageProps, Tool } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { StatusGrid } from '@/components/layouts/index/status-grid';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status-badge';

// Import tool-specific components
import { TOOL_STATUS_CONFIG, ToolStatus } from '@/components/tools/tool-status-config';
import { ToolGridView } from '@/components/tools/tool-grid-view';
import { ToolListView } from '@/components/tools/tool-list-view';
import { getToolFilterOptions } from '@/components/tools/tool-filters';

interface ToolsProps extends PageProps {
    tools: {
        data: Tool[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search?: string;
        status?: string;
        type?: string;
        location?: string;
    };
    statusCounts?: {
        active: number;
        inactive: number;
        maintenance: number;
        retired: number;
        overdue: number;
        due_soon: number;
    };
}

export default function ToolsIndex({ tools, filters, statusCounts }: ToolsProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [typeFilter, setTypeFilter] = useState(filters.type || 'all');
    const [locationFilter, setLocationFilter] = useState(filters.location || 'all');
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('tools-view', 'list');

    // Helper function to determine tool status
    const getToolStatus = (tool: Tool): ToolStatus => {
        if (tool.status !== 'active') {
            return tool.status as ToolStatus;
        }

        if (tool.next_calibration_date) {
            const daysUntil = Math.ceil(
                (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );

            if (daysUntil < 0) {
                return 'overdue';
            }
            if (daysUntil <= 7) {
                return 'due_soon';
            }
        }

        return 'active';
    };

    // Helper functions for status badges
    const getStatusBadge = (tool: Tool) => {
        const status = getToolStatus(tool);
        const config = TOOL_STATUS_CONFIG[status] || TOOL_STATUS_CONFIG.active;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (tool: Tool) => {
        const status = getToolStatus(tool);
        const config = TOOL_STATUS_CONFIG[status] || TOOL_STATUS_CONFIG.active;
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
            status: statusFilter !== 'all' ? statusFilter : undefined,
            type: typeFilter !== 'all' ? typeFilter : undefined,
            location: locationFilter !== 'all' ? locationFilter : undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/tools', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleTypeChange = (value: string) => {
        setTypeFilter(value);
        handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleLocationChange = (value: string) => {
        setLocationFilter(value);
        handleFilterChange({ location: value !== 'all' ? value : undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('all');
        setTypeFilter('all');
        setLocationFilter('all');
        router.get('/tools', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        statusFilter !== 'all' && 'status',
        typeFilter !== 'all' && 'type',
        locationFilter !== 'all' && 'location',
    ].filter(Boolean).length;

    // Action handlers
    const handleView = (toolId: number) => {
        router.get(`/tools/${toolId}`);
    };

    const handleEdit = (toolId: number) => {
        router.get(`/tools/${toolId}/edit`);
    };

    const handleDuplicate = (toolId: number) => {
        router.post(`/tools/${toolId}/duplicate`);
    };

    const handleDelete = (toolId: number) => {
        if (confirm('Are you sure you want to delete this tool?')) {
            router.delete(`/tools/${toolId}`);
        }
    };

    const handleDownloadCertificate = (toolId: number) => {
        router.get(`/tools/${toolId}/certificate/download`);
    };

    const handlePrint = (toolId: number) => {
        router.get(`/tools/${toolId}/print`);
    };

    const filterOptions = getToolFilterOptions();

    // Safe check for tools data
    if (!tools || !tools.data) {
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
            <Head title="Tools & Equipment" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Tools & Equipment"
                    description="Manage and track all calibration tools and equipment"
                    createButton={{
                        href: '/tools/create',
                        label: 'Add Tool',
                        mobileLabel: 'Add',
                    }}
                />

                {/* Status Summary Cards */}
                {statusCounts && (
                    <StatusGrid
                        statusConfigs={TOOL_STATUS_CONFIG}
                        counts={statusCounts}
                        activeStatus={statusFilter !== 'all' ? statusFilter : undefined}
                        onStatusClick={handleStatusChange}
                    />
                )}

                {/* Main Data Table */}
                <DataTableLayout
                    title="Tool Inventory"
                    searchPlaceholder="Search by name, model, serial number..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        status: statusFilter,
                        type: typeFilter,
                        location: locationFilter,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'status') {
                            setStatusFilter(value);
                            handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'type') {
                            setTypeFilter(value);
                            handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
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
                        <ToolGridView
                            tools={tools.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onDownloadCertificate={handleDownloadCertificate}
                            onPrint={handlePrint}
                            onDelete={handleDelete}
                            getStatusPill={getStatusPill}
                            getToolStatus={getToolStatus}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <ToolListView
                            tools={tools.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onDownloadCertificate={handleDownloadCertificate}
                            onPrint={handlePrint}
                            onDelete={handleDelete}
                            getStatusBadge={getStatusBadge}
                            getToolStatus={getToolStatus}
                            activeFiltersCount={activeFiltersCount}
                            onClearFilters={clearFilters}
                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={tools.current_page}
                        lastPage={tools.last_page}
                        total={tools.total}
                        from={tools.from}
                        to={tools.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}