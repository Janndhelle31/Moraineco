import { Head, Link } from '@inertiajs/react';
import { PageProps, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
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
import { Download, ArrowLeft, Search } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

interface CertificatesProps extends PageProps {
    certificates: {
        data: (CalibrationJob & { tool: { name: string }, technician: { name: string } })[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

export default function Certificates({ certificates }: CertificatesProps) {
    const [search, setSearch] = useState('');

    return (
        <AppLayout>
            <Head title="Certificates Log" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/reports">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <h2 className="text-3xl font-bold tracking-tight">Certificates Log</h2>
                    </div>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export All
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>All Issued Certificates</CardTitle>
                            <div className="flex w-full max-w-sm items-center space-x-2">
                                <Input
                                    type="text"
                                    placeholder="Search certificates..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <Button size="icon">
                                    <Search className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Certificate #</TableHead>
                                    <TableHead>Job #</TableHead>
                                    <TableHead>Tool</TableHead>
                                    <TableHead>Technician</TableHead>
                                    <TableHead>Issue Date</TableHead>
                                    <TableHead>Result</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {certificates.data.map((cert) => (
                                    <TableRow key={cert.id}>
                                        <TableCell className="font-medium">{cert.certificate_number}</TableCell>
                                        <TableCell>{cert.job_number}</TableCell>
                                        <TableCell>{cert.tool.name}</TableCell>
                                        <TableCell>{cert.technician.name}</TableCell>
                                        <TableCell>{new Date(cert.completed_date!).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                            <Badge variant={cert.is_within_tolerance ? 'success' : 'destructive'}>
                                                {cert.is_within_tolerance ? 'PASS' : 'FAIL'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" asChild>
                                                <Link href={`/calibration/jobs/${cert.id}/certificate`}>
                                                    <Download className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Showing {certificates.data.length} of {certificates.total} certificates
                            </p>
                            <div className="flex space-x-2">
                                {certificates.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/reports/certificates', { page: certificates.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {certificates.current_page < certificates.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/reports/certificates', { page: certificates.current_page + 1 })}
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