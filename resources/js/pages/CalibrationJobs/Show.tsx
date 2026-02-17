import { Head, Link, router } from '@inertiajs/react';
import { PageProps, CalibrationJob, Tool, User, Customer, Vehicle } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
    ArrowLeft, 
    Calendar, 
    Wrench, 
    User as UserIcon,
    CheckCircle,
    Clock,
    AlertTriangle,
    Download,
    FileText
} from 'lucide-react';

interface CalibrationJobsShowProps extends PageProps {
    job: CalibrationJob & {
        tool: Tool;
        technician: User;
        customer?: Customer;
        vehicle?: Vehicle;
    };
}

export default function CalibrationJobsShow({ job }: CalibrationJobsShowProps) {
    const getStatusBadge = () => {
        switch (job.status) {
            case 'pending':
                return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
            case 'in_progress':
                return <Badge variant="outline" className="bg-blue-100 text-blue-800">In Progress</Badge>;
            case 'completed':
                return <Badge variant="outline" className="bg-green-100 text-green-800">Completed</Badge>;
            case 'cancelled':
                return <Badge variant="outline" className="bg-gray-100 text-gray-800">Cancelled</Badge>;
            case 'failed':
                return <Badge variant="outline" className="bg-red-100 text-red-800">Failed</Badge>;
            default:
                return <Badge>{job.status}</Badge>;
        }
    };

    const handleComplete = () => {
        router.visit(`/calibration/jobs/${job.id}/edit`, {
            method: 'get'
        });
    };

    const handleDownloadCertificate = () => {
        // Implement certificate download
    };

    return (
        <AppLayout>
            <Head title={`Job #${job.job_number}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/calibration/jobs">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">Job #{job.job_number}</h2>
                            <div className="flex items-center space-x-2 mt-1">
                                {getStatusBadge()}
                                {job.certificate_number && (
                                    <Badge variant="outline" className="bg-green-100">
                                        Certificate: {job.certificate_number}
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        {job.status === 'pending' && (
                            <Button onClick={handleComplete}>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Complete Job
                            </Button>
                        )}
                        {job.certificate_number && (
                            <Button variant="outline" onClick={handleDownloadCertificate}>
                                <Download className="mr-2 h-4 w-4" />
                                Certificate
                            </Button>
                        )}
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Tool Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Link href={`/tools/${job.tool.id}`} className="hover:underline">
                                <p className="font-medium">{job.tool.name}</p>
                            </Link>
                            <p className="text-sm text-muted-foreground">
                                {job.tool.manufacturer} {job.tool.model}
                            </p>
                            <p className="text-sm">SN: {job.tool.serial_number}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Technician</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-2">
                                <UserIcon className="h-4 w-4" />
                                <span className="font-medium">{job.technician.name}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Dates</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2">
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Calibration:</dt>
                                    <dd>{new Date(job.calibration_date).toLocaleDateString()}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Due Date:</dt>
                                    <dd>{new Date(job.due_date).toLocaleDateString()}</dd>
                                </div>
                                {job.completed_date && (
                                    <div className="flex justify-between">
                                        <dt className="text-muted-foreground">Completed:</dt>
                                        <dd>{new Date(job.completed_date).toLocaleDateString()}</dd>
                                    </div>
                                )}
                            </dl>
                        </CardContent>
                    </Card>
                </div>

                {/* Customer & Vehicle Info */}
                {(job.customer || job.vehicle) && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer & Vehicle</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                {job.customer && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">Customer</p>
                                        <Link href={`/customers/${job.customer.id}`} className="font-medium hover:underline">
                                            {job.customer.name}
                                        </Link>
                                    </div>
                                )}
                                {job.vehicle && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">Vehicle</p>
                                        <Link href={`/vehicles/${job.vehicle.id}`} className="font-medium hover:underline">
                                            {job.vehicle.year} {job.vehicle.make} {job.vehicle.model}
                                        </Link>
                                        <p className="text-sm">{job.vehicle.license_plate}</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Readings */}
                {(job.as_found_readings || job.as_left_readings) && (
                    <div className="grid gap-4 md:grid-cols-2">
                        {job.as_found_readings && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">As Found Readings</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <pre className="text-sm bg-gray-50 p-4 rounded">
                                        {JSON.stringify(job.as_found_readings, null, 2)}
                                    </pre>
                                </CardContent>
                            </Card>
                        )}
                        {job.as_left_readings && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg">As Left Readings</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <pre className="text-sm bg-gray-50 p-4 rounded">
                                        {JSON.stringify(job.as_left_readings, null, 2)}
                                    </pre>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}

                {/* Result */}
                {job.is_within_tolerance !== null && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Result</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-2">
                                {job.is_within_tolerance ? (
                                    <>
                                        <CheckCircle className="h-6 w-6 text-green-500" />
                                        <span className="text-lg font-medium text-green-600">Pass - Within Tolerance</span>
                                    </>
                                ) : (
                                    <>
                                        <AlertTriangle className="h-6 w-6 text-red-500" />
                                        <span className="text-lg font-medium text-red-600">Fail - Out of Tolerance</span>
                                    </>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Notes */}
                {job.notes && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap">{job.notes}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}