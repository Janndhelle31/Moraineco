import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Wrench, AlertTriangle, Clock } from 'lucide-react';

interface VehicleSummaryCardsProps {
    summary?: {
        total_vehicles?: number;
        active_count?: number;
        maintenance_count?: number;
        out_of_service_count?: number;
        total_mileage?: number;
        avg_mileage?: number;
    };
}

export function VehicleSummaryCards({ summary }: VehicleSummaryCardsProps) {
    // Provide default values if summary or its properties are undefined
    const totalVehicles = summary?.total_vehicles ?? 0;
    const activeCount = summary?.active_count ?? 0;
    const maintenanceCount = summary?.maintenance_count ?? 0;
    const outOfServiceCount = summary?.out_of_service_count ?? 0;
    const avgMileage = summary?.avg_mileage;

    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Vehicles</CardTitle>
                    <Car className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalVehicles}</div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Active: {activeCount}</p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">In Maintenance</CardTitle>
                    <Wrench className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        {maintenanceCount}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Currently in service</p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Out of Service</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                        {outOfServiceCount}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Need immediate attention</p>
                </CardContent>
            </Card>

            <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg. Mileage</CardTitle>
                    <Clock className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {avgMileage ? `${avgMileage.toLocaleString()} mi` : 'N/A'}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Fleet average</p>
                </CardContent>
            </Card>
        </div>
    );
}