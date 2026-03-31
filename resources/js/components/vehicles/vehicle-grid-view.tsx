import { VehicleGridCard } from './vehicle-grid-card';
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
    location?: string;
    next_maintenance_date?: string;
}

interface VehicleGridViewProps {
    vehicles: Vehicle[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onServiceHistory: (id: number) => void;
    onScheduleMaintenance: (id: number) => void;
    onPrintDetails: (id: number) => void;
    onExportData: (id: number) => void;
    getStatusPill: (status: string) => JSX.Element;
}

export function VehicleGridView({
    vehicles,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onServiceHistory,
    onScheduleMaintenance,
    onPrintDetails,
    onExportData,
    getStatusPill,
}: VehicleGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {vehicles.map((vehicle) => (
                <VehicleGridCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onView={onView}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onDelete={onDelete}
                    onServiceHistory={onServiceHistory}
                    onScheduleMaintenance={onScheduleMaintenance}
                    onPrintDetails={onPrintDetails}
                    onExportData={onExportData}
                    getStatusPill={getStatusPill}
                />
            ))}
        </div>
    );
}