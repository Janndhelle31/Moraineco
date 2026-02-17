import { Head, Link, router } from '@inertiajs/react';
import { PageProps, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Eye, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useState } from 'react';

interface CalibrationJobsProps extends PageProps {
    jobs: {
        data: (CalibrationJob & { tool: { name: string }, customer: { name: string } | null })[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search?: string;
        status?: string;
    };
}

export default function CalibrationJobsIndex({ jobs, filters }: CalibrationJobsProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/calibration/jobs', { search }, { preserveState: true });
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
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
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <Clock className="h-4 w-4 text-yellow-500" />;
            case 'in_progress':
                return <Clock className="h-4 w-4 text-blue-500" />;
            case 'completed':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'cancelled':
                return <XCircle className="h-4 w-4 text-gray-500" />;
            case 'failed':
                return <XCircle className="h-4 w-4 text-red-500" />;
            default:
                return null;
        }
    };

    return (
        <AppLayout>
            <Head title="Calibration Jobs" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Calibration Jobs</h2>
                    <Button asChild>
                        <Link href="/calibration/jobs/create">
                            <Plus className="mr-2 h-4 w-4" />
                            New Calibration Job
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Job List</CardTitle>
                        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                            <Input
                                type="text"
                                placeholder="Search by job #, tool, customer..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Button type="submit" size="icon">
                                <Search className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Job #</TableHead>
                                    <TableHead>Tool</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Calibration Date</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead>Certificate</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {jobs.data.map((job) => (
                                    <TableRow key={job.id}>
                                        <TableCell className="font-medium">{job.job_number}</TableCell>
                                        <TableCell>{job.tool?.name || 'N/A'}</TableCell>
                                        <TableCell>{job.customer?.name || 'Internal'}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                {getStatusIcon(job.status)}
                                                {getStatusBadge(job.status)}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {new Date(job.calibration_date).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center">
                                                <Calendar className="mr-2 h-4 w-4" />
                                                {new Date(job.due_date).toLocaleDateString()}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {job.certificate_number ? (
                                                <Badge variant="outline" className="bg-green-100">
                                                    {job.certificate_number}
                                                </Badge>
                                            ) : (
                                                '-'
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end space-x-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/calibration/jobs/${job.id}`}>
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                {job.status === 'pending' && (
                                                    <Button variant="ghost" size="icon" asChild>
                                                        <Link href={`/calibration/jobs/${job.id}/edit`}>
                                                            <Eye className="h-4 w-4" />
                                                        </Link>
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Showing {jobs.data.length} of {jobs.total} jobs
                            </p>
                            <div className="flex space-x-2">
                                {jobs.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/calibration/jobs', { page: jobs.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {jobs.current_page < jobs.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/calibration/jobs', { page: jobs.current_page + 1 })}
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