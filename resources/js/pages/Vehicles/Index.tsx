import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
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

// Import vehicle-specific components
import { VEHICLE_STATUS_CONFIG, VehicleStatus } from '@/components/vehicles/vehicle-status-config';
import { VehicleSummaryCards } from '@/components/vehicles/vehicle-summary-cards';
import { VehicleGridView } from '@/components/vehicles/vehicle-grid-view';
import { VehicleListView } from '@/components/vehicles/vehicle-list-view';
import { getVehicleFilterOptions } from '@/components/vehicles/vehicle-filters';

interface Vehicle {
    id: number;
    make: string;
    model: string;
    year: number;
    license_plate: string;
    vin: string;
    status: 'active' | 'inactive' | 'maintenance' | 'out_of_service' | 'reserved';
    fuel_type?: string;
    mileage?: number;
    location?: string;
    department?: string;
    last_maintenance_date?: string;
    next_maintenance_date?: string;
    created_at: string;
    updated_at: string;
}

interface VehiclesProps extends PageProps {
    vehicles: {
        data: Vehicle[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    summary: {
        total_vehicles: number;
        active_count: number;
        maintenance_count: number;
        out_of_service_count: number;
        total_mileage?: number;
        avg_mileage?: number;
    };
    filters: {
        search?: string;
        status?: string;
        fuel_type?: string;
        department?: string;
    };
    statusCounts?: {
        active: number;
        inactive: number;
        maintenance: number;
        out_of_service: number;
        reserved: number;
    };
}

export default function VehiclesIndex({ vehicles, summary, filters, statusCounts }: VehiclesProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [fuelTypeFilter, setFuelTypeFilter] = useState(filters.fuel_type || 'all');
    const [departmentFilter, setDepartmentFilter] = useState(filters.department || 'all');
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('vehicles-view', 'list');

    // Helper functions
    const getStatusBadge = (status: string) => {
        const config = VEHICLE_STATUS_CONFIG[status as VehicleStatus] || VEHICLE_STATUS_CONFIG.inactive;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (status: string) => {
        const config = VEHICLE_STATUS_CONFIG[status as VehicleStatus] || VEHICLE_STATUS_CONFIG.inactive;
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
            fuel_type: fuelTypeFilter !== 'all' ? fuelTypeFilter : undefined,
            department: departmentFilter !== 'all' ? departmentFilter : undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/vehicles', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleFuelTypeChange = (value: string) => {
        setFuelTypeFilter(value);
        handleFilterChange({ fuel_type: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleDepartmentChange = (value: string) => {
        setDepartmentFilter(value);
        handleFilterChange({ department: value !== 'all' ? value : undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('all');
        setFuelTypeFilter('all');
        setDepartmentFilter('all');
        router.get('/vehicles', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        statusFilter !== 'all' && 'status',
        fuelTypeFilter !== 'all' && 'fuel_type',
        departmentFilter !== 'all' && 'department',
    ].filter(Boolean).length;

    // Action handlers
    const handleView = (vehicleId: number) => {
        router.get(`/vehicles/${vehicleId}`);
    };

    const handleEdit = (vehicleId: number) => {
        router.get(`/vehicles/${vehicleId}/edit`);
    };

    const handleDuplicate = (vehicleId: number) => {
        router.post(`/vehicles/${vehicleId}/duplicate`);
    };

    const handleDelete = (vehicleId: number) => {
        if (confirm('Are you sure you want to delete this vehicle?')) {
            router.delete(`/vehicles/${vehicleId}`);
        }
    };

    const handleServiceHistory = (vehicleId: number) => {
        router.get(`/vehicles/${vehicleId}/service-history`);
    };

    const handleScheduleMaintenance = (vehicleId: number) => {
        router.get(`/vehicles/${vehicleId}/schedule-maintenance`);
    };

    const handlePrintDetails = (vehicleId: number) => {
        router.get(`/vehicles/${vehicleId}/print`);
    };

    const handleExportData = (vehicleId: number) => {
        router.get(`/vehicles/${vehicleId}/export`);
    };

    const filterOptions = getVehicleFilterOptions();

    // Safe check for vehicles data
    if (!vehicles || !vehicles.data) {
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
            <Head title="Vehicles" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Vehicles"
                    description="Manage and track all fleet vehicles"
                    createButton={{
                        href: '/vehicles/create',
                        label: 'Add Vehicle',
                        mobileLabel: 'Add',
                    }}
                />

                {/* Summary Cards */}
                <VehicleSummaryCards summary={summary} />

                {/* Status Summary Cards */}
                {statusCounts && (
                    <StatusGrid
                        statusConfigs={VEHICLE_STATUS_CONFIG}
                        counts={statusCounts}
                        activeStatus={statusFilter !== 'all' ? statusFilter : undefined}
                        onStatusClick={handleStatusChange}
                    />
                )}

                {/* Main Data Table */}
                <DataTableLayout
                    title="Fleet Vehicles"
                    searchPlaceholder="Search by make, model, license plate, VIN..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        status: statusFilter,
                        fuel_type: fuelTypeFilter,
                        department: departmentFilter,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'status') {
                            setStatusFilter(value);
                            handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'fuel_type') {
                            setFuelTypeFilter(value);
                            handleFilterChange({ fuel_type: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'department') {
                            setDepartmentFilter(value);
                            handleFilterChange({ department: value !== 'all' ? value : undefined, page: 1 });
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
                        <VehicleGridView
                            vehicles={vehicles.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onDelete={handleDelete}
                            onServiceHistory={handleServiceHistory}
                            onScheduleMaintenance={handleScheduleMaintenance}
                            onPrintDetails={handlePrintDetails}
                            onExportData={handleExportData}
                            getStatusPill={getStatusPill}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <VehicleListView
                            vehicles={vehicles.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onDelete={handleDelete}
                            onServiceHistory={handleServiceHistory}
                            onScheduleMaintenance={handleScheduleMaintenance}
                            onPrintDetails={handlePrintDetails}
                            onExportData={handleExportData}
                            getStatusBadge={getStatusBadge}
                            activeFiltersCount={activeFiltersCount}
                            onClearFilters={clearFilters}
                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={vehicles.current_page}
                        lastPage={vehicles.last_page}
                        total={vehicles.total}
                        from={vehicles.from}
                        to={vehicles.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}