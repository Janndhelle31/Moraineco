import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Tool, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
    ArrowLeft, 
    Edit, 
    Calendar, 
    Wrench, 
    AlertTriangle,
    CheckCircle,
    Clock,
    FileText
} from 'lucide-react';

interface ToolsShowProps extends PageProps {
    tool: Tool & {
        calibrationJobs: (CalibrationJob & { technician: { name: string } })[];
    };
}

export default function ToolsShow({ tool }: ToolsShowProps) {
    const getStatusBadge = () => {
        if (tool.status !== 'active') {
            return <Badge variant="secondary">{tool.status}</Badge>;
        }

        if (tool.next_calibration_date) {
            const daysUntil = Math.ceil(
                (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );

            if (daysUntil < 0) {
                return <Badge variant="destructive">Overdue</Badge>;
            }
            if (daysUntil <= 7) {
                return <Badge variant="warning" className="bg-yellow-100 text-yellow-800">Due Soon</Badge>;
            }
        }

        return <Badge variant="success" className="bg-green-100 text-green-800">Active</Badge>;
    };

    const handleScheduleCalibration = () => {
        router.visit(`/calibration/jobs/create?tool_id=${tool.id}`);
    };

    return (
        <AppLayout>
            <Head title={`${tool.name}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/tools">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">{tool.name}</h2>
                            <p className="text-muted-foreground">
                                {tool.manufacturer} {tool.model} | SN: {tool.serial_number}
                            </p>
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <Button variant="outline" onClick={handleScheduleCalibration}>
                            <Calendar className="mr-2 h-4 w-4" />
                            Schedule Calibration
                        </Button>
                        <Button asChild>
                            <Link href={`/tools/${tool.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Tool
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Status Banner */}
                {tool.status === 'under_maintenance' && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                        <div className="flex">
                            <Wrench className="h-5 w-5 text-blue-400" />
                            <p className="ml-3 text-sm text-blue-700">
                                This tool is currently under maintenance.
                            </p>
                        </div>
                    </div>
                )}

                {tool.next_calibration_date && new Date(tool.next_calibration_date) < new Date() && (
                    <div className="bg-red-50 border-l-4 border-red-400 p-4">
                        <div className="flex">
                            <AlertTriangle className="h-5 w-5 text-red-400" />
                            <p className="ml-3 text-sm text-red-700">
                                This tool is overdue for calibration! Last calibration: {new Date(tool.last_calibration_date!).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                )}

                {/* Details Grid */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Status Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2">
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Status:</dt>
                                    <dd>{getStatusBadge()}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Location:</dt>
                                    <dd>{tool.location || 'Not specified'}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Calibration Frequency:</dt>
                                    <dd>{tool.calibration_frequency_days} days</dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Calibration Dates</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2">
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Last Calibration:</dt>
                                    <dd>
                                        {tool.last_calibration_date 
                                            ? new Date(tool.last_calibration_date).toLocaleDateString()
                                            : 'Never'
                                        }
                                    </dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Next Due:</dt>
                                    <dd className={tool.next_calibration_date && new Date(tool.next_calibration_date) < new Date() ? 'text-red-600 font-bold' : ''}>
                                        {tool.next_calibration_date 
                                            ? new Date(tool.next_calibration_date).toLocaleDateString()
                                            : 'Not scheduled'
                                        }
                                    </dd>
                                </div>
                                {tool.next_calibration_date && (
                                    <div className="flex justify-between">
                                        <dt className="text-muted-foreground">Days Until Due:</dt>
                                        <dd>
                                            {Math.ceil(
                                                (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                                            )}
                                        </dd>
                                    </div>
                                )}
                            </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Specifications</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2">
                                {tool.range_min && tool.range_max && (
                                    <div className="flex justify-between">
                                        <dt className="text-muted-foreground">Range:</dt>
                                        <dd>{tool.range_min} - {tool.range_max} {tool.unit}</dd>
                                    </div>
                                )}
                                {tool.accuracy && (
                                    <div className="flex justify-between">
                                        <dt className="text-muted-foreground">Accuracy:</dt>
                                        <dd>{tool.accuracy}</dd>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <dt className="text-muted-foreground">Type:</dt>
                                    <dd className="capitalize">{tool.type.replace('_', ' ')}</dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>
                </div>

                {/* Calibration History */}
                <Card>
                    <CardHeader>
                        <CardTitle>Calibration History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {tool.calibrationJobs && tool.calibrationJobs.length > 0 ? (
                            <div className="space-y-4">
                                {tool.calibrationJobs.map((job) => (
                                    <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex items-center space-x-4">
                                            {job.status === 'completed' ? (
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                            ) : job.status === 'pending' ? (
                                                <Clock className="h-5 w-5 text-yellow-500" />
                                            ) : (
                                                <AlertTriangle className="h-5 w-5 text-red-500" />
                                            )}
                                            <div>
                                                <p className="font-medium">Job #{job.job_number}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    Technician: {job.technician.name}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm">
                                                {new Date(job.calibration_date).toLocaleDateString()}
                                            </p>
                                            {job.certificate_number && (
                                                <p className="text-xs text-muted-foreground">
                                                    Cert: {job.certificate_number}
                                                </p>
                                            )}
                                        </div>
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/calibration/jobs/${job.id}`}>
                                                View
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground">No calibration history available.</p>
                        )}
                    </CardContent>
                </Card>

                {/* Notes */}
                {tool.notes && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap">{tool.notes}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}