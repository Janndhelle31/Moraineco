import { Head, Link } from '@inertiajs/react';
import { PageProps, Vehicle, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Wrench, User, Download } from 'lucide-react';

interface VehicleHistoryProps extends PageProps {
    vehicle: Vehicle & { customer: { name: string } };
    history: {
        data: (CalibrationJob & { tool: { name: string }, technician: { name: string } })[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

export default function VehicleHistory({ vehicle, history }: VehicleHistoryProps) {
    return (
        <AppLayout>
            <Head title={`${vehicle.make} ${vehicle.model} - History`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href={`/vehicles/${vehicle.id}`}>
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                Calibration History
                            </h2>
                            <p className="text-muted-foreground">
                                {vehicle.year} {vehicle.make} {vehicle.model} - {vehicle.license_plate}
                            </p>
                        </div>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>All Calibration Records</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {history.data.map((job) => (
                                <div key={job.id} className="border rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4 text-blue-500" />
                                            <span className="font-medium">
                                                {new Date(job.calibration_date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <Badge variant={
                                            job.status === 'completed' ? 'success' :
                                            job.status === 'pending' ? 'warning' :
                                            'secondary'
                                        }>
                                            {job.status}
                                        </Badge>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-2">
                                        <div className="flex items-center space-x-2">
                                            <Wrench className="h-4 w-4 text-muted-foreground" />
                                            <span>{job.tool.name}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <User className="h-4 w-4 text-muted-foreground" />
                                            <span>{job.technician.name}</span>
                                        </div>
                                    </div>

                                    {job.certificate_number && (
                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-sm text-muted-foreground">
                                                    Certificate: {job.certificate_number}
                                                </span>
                                            </div>
                                            <Button variant="ghost" size="sm">
                                                <Download className="h-4 w-4 mr-2" />
                                                Download
                                            </Button>
                                        </div>
                                    )}

                                    {job.notes && (
                                        <p className="mt-2 text-sm text-muted-foreground border-t pt-2">
                                            {job.notes}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}