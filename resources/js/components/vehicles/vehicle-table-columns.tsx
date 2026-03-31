import { Link } from '@inertiajs/react';
import { 
    Car, Fuel, Calendar, MapPin, MoreVertical, Eye, Edit, Copy, 
    FileText, Wrench, Printer, Download, Trash2, AlertTriangle 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
    mileage?: number;
    location?: string;
    department?: string;
    last_maintenance_date?: string;
    next_maintenance_date?: string;
}

interface VehicleTableColumnsProps {
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onServiceHistory: (id: number) => void;
    onScheduleMaintenance: (id: number) => void;
    onPrintDetails: (id: number) => void;
    onExportData: (id: number) => void;
    getStatusBadge: (status: string) => JSX.Element;
}

export const getVehicleTableColumns = ({
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onServiceHistory,
    onScheduleMaintenance,
    onPrintDetails,
    onExportData,
    getStatusBadge,
}: VehicleTableColumnsProps) => [
    {
        key: 'vehicle',
        header: 'Vehicle',
        cell: (vehicle: Vehicle) => (
            <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                    <Car className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                </div>
                <div>
                    <Link href={`/vehicles/${vehicle.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                        {vehicle.year} {vehicle.make} {vehicle.model}
                    </Link>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                        {vehicle.license_plate}
                    </div>
                </div>
            </div>
        ),
    },
    {
        key: 'vin',
        header: 'VIN',
        cell: (vehicle: Vehicle) => (
            <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                {truncateText(vehicle.vin, 10)}
            </span>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'status',
        header: 'Status',
        cell: (vehicle: Vehicle) => (
            <div className="flex items-center space-x-2">
                {getStatusBadge(vehicle.status)}
                {vehicle.status === 'maintenance' && (
                    <AlertTriangle className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                )}
            </div>
        ),
        className: 'w-[140px]',
    },
    {
        key: 'fuel_type',
        header: 'Fuel',
        cell: (vehicle: Vehicle) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Fuel className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {vehicle.fuel_type ? (
                    <span className="capitalize">{vehicle.fuel_type.replace('_', ' ')}</span>
                ) : '-'}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'mileage',
        header: 'Mileage',
        cell: (vehicle: Vehicle) => (
            <div className="text-sm text-gray-700 dark:text-gray-300">
                {vehicle.mileage ? `${vehicle.mileage.toLocaleString()} mi` : '-'}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'next_maintenance',
        header: 'Next Maint.',
        cell: (vehicle: Vehicle) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {vehicle.next_maintenance_date 
                    ? new Date(vehicle.next_maintenance_date).toLocaleDateString()
                    : 'Not scheduled'
                }
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'location',
        header: 'Location',
        cell: (vehicle: Vehicle) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <MapPin className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {vehicle.location || '-'}
            </div>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'department',
        header: 'Dept',
        cell: (vehicle: Vehicle) => (
            <div className="text-sm text-gray-700 dark:text-gray-300">
                {vehicle.department ? (
                    <span className="capitalize">{vehicle.department.replace('_', ' ')}</span>
                ) : '-'}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'actions',
        header: 'Actions',
        cell: (vehicle: Vehicle) => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onView(vehicle.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                    </DropdownMenuItem>
                    {vehicle.status !== 'out_of_service' && (
                        <DropdownMenuItem onClick={() => onEdit(vehicle.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Vehicle
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => onDuplicate(vehicle.id)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onServiceHistory(vehicle.id)}>
                        <FileText className="mr-2 h-4 w-4" />
                        Service History
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onScheduleMaintenance(vehicle.id)}>
                        <Wrench className="mr-2 h-4 w-4" />
                        Schedule Maintenance
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onPrintDetails(vehicle.id)}>
                        <Printer className="mr-2 h-4 w-4" />
                        Print Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onExportData(vehicle.id)}>
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                        onClick={() => onDelete(vehicle.id)}
                        className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
        className: 'w-[80px] text-center',
    },
];