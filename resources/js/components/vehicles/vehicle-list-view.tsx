import { Search } from 'lucide-react';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { getVehicleTableColumns } from './vehicle-table-columns';
import { JSX } from 'react';

interface Vehicle {
    id: number;
    make: string;
    model: string;
    year: number;
    license_plate: string;
    vin: string;
    status: string;
    fuel_type?: string;
    mileage?: number;
    location?: string;
    department?: string;
    last_maintenance_date?: string;
    next_maintenance_date?: string;
}

interface VehicleListViewProps {
    vehicles: Vehicle[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onServiceHistory: (id: number) => void;
    onScheduleMaintenance: (id: number) => void;
    onPrintDetails: (id: number) => void;
    onExportData: (id: number) => void;
    getStatusBadge: (status: string) => JSX.Element;
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function VehicleListView({
    vehicles,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onServiceHistory,
    onScheduleMaintenance,
    onPrintDetails,
    onExportData,
    getStatusBadge,
    activeFiltersCount,
    onClearFilters,
}: VehicleListViewProps) {
    const columns = getVehicleTableColumns({
        onView,
        onEdit,
        onDuplicate,
        onDelete,
        onServiceHistory,
        onScheduleMaintenance,
        onPrintDetails,
        onExportData,
        getStatusBadge,
    });

    return (
        <DataTableMobile
            data={vehicles}
            columns={columns}
            keyExtractor={(vehicle) => vehicle.id}
            onRowClick={(vehicle) => onView(vehicle.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No vehicles found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Add your first vehicle to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={onClearFilters}
                />
            }
        />
    );
}