import { Head, Link } from '@inertiajs/react';
import { PageProps, Tool, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, CheckCircle, Clock, AlertTriangle, Download } from 'lucide-react';

interface ToolsHistoryProps extends PageProps {
    tool: Tool;
    history: {
        data: (CalibrationJob & { technician: { name: string } })[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

export default function ToolsHistory({ tool, history }: ToolsHistoryProps) {
    return (
        <AppLayout>
            <Head title={`${tool.name} - History`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href={`/tools/${tool.id}`}>
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                Calibration History
                            </h2>
                            <p className="text-muted-foreground">
                                {tool.name} - {tool.manufacturer} {tool.model}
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
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-2">
                                            {job.status === 'completed' ? (
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                            ) : job.status === 'pending' ? (
                                                <Clock className="h-5 w-5 text-yellow-500" />
                                            ) : (
                                                <AlertTriangle className="h-5 w-5 text-red-500" />
                                            )}
                                            <span className="font-medium">Job #{job.job_number}</span>
                                        </div>
                                        <Badge variant={
                                            job.status === 'completed' ? 'success' :
                                            job.status === 'pending' ? 'warning' :
                                            'destructive'
                                        }>
                                            {job.status}
                                        </Badge>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Calibration Date</p>
                                            <p className="font-medium">
                                                {new Date(job.calibration_date).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Due Date</p>
                                            <p className="font-medium">
                                                {new Date(job.due_date).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Technician</p>
                                            <p className="font-medium">{job.technician.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Certificate</p>
                                            <p className="font-medium">{job.certificate_number || 'Pending'}</p>
                                        </div>
                                    </div>

                                    {job.is_within_tolerance !== null && (
                                        <div className="mb-4">
                                            <p className="text-sm text-muted-foreground">Result</p>
                                            <Badge variant={job.is_within_tolerance ? 'success' : 'destructive'}>
                                                {job.is_within_tolerance ? 'Within Tolerance' : 'Out of Tolerance'}
                                            </Badge>
                                        </div>
                                    )}

                                    {job.notes && (
                                        <div className="mb-4">
                                            <p className="text-sm text-muted-foreground">Notes</p>
                                            <p className="text-sm">{job.notes}</p>
                                        </div>
                                    )}

                                    <div className="flex justify-end space-x-2">
                                        {job.certificate_number && (
                                            <Button variant="outline" size="sm">
                                                <Download className="h-4 w-4 mr-2" />
                                                Certificate
                                            </Button>
                                        )}
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/calibration/jobs/${job.id}`}>
                                                View Details
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Showing {history.data.length} of {history.total} records
                            </p>
                            <div className="flex space-x-2">
                                {history.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get(`/tools/${tool.id}/history`, { page: history.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {history.current_page < history.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get(`/tools/${tool.id}/history`, { page: history.current_page + 1 })}
                                    >
                                        Next
                                    </Button>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}