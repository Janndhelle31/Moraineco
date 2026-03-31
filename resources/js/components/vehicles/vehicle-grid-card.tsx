import { Fuel, Calendar, MapPin, FileText, Eye, Edit, Copy, Wrench, Printer, Download, Trash2, MoreVertical } from 'lucide-react';
import { DataCard } from '@/components/pages/data-card';
import { truncateText } from '@/lib/utils';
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

interface VehicleGridCardProps {
    vehicle: Vehicle;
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

export function VehicleGridCard({
    vehicle,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onServiceHistory,
    onScheduleMaintenance,
    onPrintDetails,
    onExportData,
    getStatusPill,
}: VehicleGridCardProps) {
    return (
        <DataCard
            key={vehicle.id}
            id={vehicle.id}
            title={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            subtitle={vehicle.license_plate}
            statusBadge={getStatusPill(vehicle.status)}
            metadata={[
                {
                    icon: <Fuel className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Fuel',
                    value: vehicle.fuel_type ? vehicle.fuel_type.replace('_', ' ') : 'N/A',
                },
                {
                    icon: <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Next Maint.',
                    value: vehicle.next_maintenance_date 
                        ? new Date(vehicle.next_maintenance_date).toLocaleDateString()
                        : 'Not scheduled',
                },
                {
                    icon: <MapPin className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Location',
                    value: vehicle.location || 'N/A',
                },
                {
                    icon: <FileText className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'VIN',
                    value: truncateText(vehicle.vin, 8),
                },
            ]}
            actions={{
                view: {
                    label: 'View Details',
                    onClick: () => onView(vehicle.id),
                    icon: <Eye className="h-3 w-3" />
                },
                edit: vehicle.status !== 'out_of_service' ? {
                    label: 'Edit',
                    onClick: () => onEdit(vehicle.id),
                    icon: <Edit className="h-3 w-3" />
                } : undefined,
                more: {
                    label: 'More Actions',
                    icon: <MoreVertical className="h-4 w-4" />,
                    items: [
                        {
                            label: 'Duplicate',
                            onClick: () => onDuplicate(vehicle.id),
                            icon: <Copy className="h-4 w-4" />
                        },
                        {
                            label: 'Service History',
                            onClick: () => onServiceHistory(vehicle.id),
                            icon: <FileText className="h-4 w-4" />
                        },
                        {
                            label: 'Schedule Maintenance',
                            onClick: () => onScheduleMaintenance(vehicle.id),
                            icon: <Wrench className="h-4 w-4" />
                        },
                        {
                            label: 'Print Details',
                            onClick: () => onPrintDetails(vehicle.id),
                            icon: <Printer className="h-4 w-4" />
                        },
                        {
                            label: 'Export Data',
                            onClick: () => onExportData(vehicle.id),
                            icon: <Download className="h-4 w-4" />
                        },
                        {
                            label: 'Delete',
                            onClick: () => onDelete(vehicle.id),
                            icon: <Trash2 className="h-4 w-4" />,
                            className: 'text-red-600 dark:text-red-400'
                        }
                    ]
                }
            }}
            onClick={() => onView(vehicle.id)}
            className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
        />
    );
}