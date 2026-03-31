import { Head, Link, router } from '@inertiajs/react';
import { PageProps, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Download, Search, FileText, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
    ShowPageLayout,
    ShowPageCard
} from '@/components/layouts/show';

interface CertificatesProps extends PageProps {
    certificates: {
        data: (CalibrationJob & { 
            tool: { name: string; model?: string; manufacturer?: string };
            technician: { name: string };
        })[];
        current_page: number;
        last_page: number;
        total: number;
        per_page: number;
    };
}

export default function Certificates({ certificates }: CertificatesProps) {
    const [search, setSearch] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = () => {
        if (search.trim()) {
            setIsSearching(true);
            router.get('/reports/certificates', { search }, {
                preserveState: true,
                onFinish: () => setIsSearching(false)
            });
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleClearSearch = () => {
        setSearch('');
        router.get('/reports/certificates');
    };

    const handleExportAll = () => {
        router.get('/reports/certificates/export', {
            search: search || undefined
        });
    };

    const handlePageChange = (page: number) => {
        router.get('/reports/certificates', {
            page,
            search: search || undefined
        });
    };

    const getResultBadge = (isWithinTolerance: boolean) => {
        if (isWithinTolerance) {
            return (
                <Badge variant="success" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    PASS
                </Badge>
            );
        }
        return (
            <Badge variant="destructive">
                <XCircle className="mr-1 h-3 w-3" />
                FAIL
            </Badge>
        );
    };

    // Calculate statistics
    const totalCertificates = certificates.total;
    const passCount = certificates.data.filter(cert => cert.is_within_tolerance).length;
    const failCount = totalCertificates - passCount;
    const passRate = totalCertificates > 0 ? ((passCount / totalCertificates) * 100).toFixed(1) : 0;

    return (
        <AppLayout>
            <Head title="Certificates Log" />

            <ShowPageLayout
                title="Certificates Log"
                subtitle={`${totalCertificates} total certificates issued`}
                backUrl="/reports"
                actions={[
                    {
                        label: "Export All",
                        onClick: handleExportAll,
                        icon: <Download className="h-4 w-4" />,
                        variant: "outline"
                    }
                ]}
            >
                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <ShowPageCard title="Total Certificates">
                        <div className="text-3xl font-bold dark:text-gray-100">{totalCertificates}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Issued certificates
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Passed">
                        <div className="text-3xl font-bold text-green-600 dark:text-green-400">{passCount}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Within tolerance
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Failed">
                        <div className="text-3xl font-bold text-red-600 dark:text-red-400">{failCount}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Out of tolerance
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Pass Rate">
                        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{passRate}%</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Overall success rate
                        </p>
                    </ShowPageCard>
                </div>

                {/* Certificates Table */}
                <ShowPageCard 
                    title="All Issued Certificates"
                    headerAction={
                        <div className="flex items-center space-x-2">
                            <div className="relative">
                                <Input
                                    type="text"
                                    placeholder="Search by certificate #, job #, or tool..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-64 pl-9 dark:bg-gray-800 dark:border-gray-700"
                                />
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            </div>
                            <Button 
                                size="sm" 
                                onClick={handleSearch}
                                disabled={isSearching}
                            >
                                {isSearching ? 'Searching...' : 'Search'}
                            </Button>
                            {search && (
                                <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    onClick={handleClearSearch}
                                >
                                    Clear
                                </Button>
                            )}
                        </div>
                    }
                >
                    {certificates.data.length > 0 ? (
                        <>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="dark:text-gray-300">Certificate #</TableHead>
                                            <TableHead className="dark:text-gray-300">Job #</TableHead>
                                            <TableHead className="dark:text-gray-300">Tool</TableHead>
                                            <TableHead className="dark:text-gray-300">Technician</TableHead>
                                            <TableHead className="dark:text-gray-300">Issue Date</TableHead>
                                            <TableHead className="dark:text-gray-300">Result</TableHead>
                                            <TableHead className="text-right dark:text-gray-300">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {certificates.data.map((cert) => (
                                            <TableRow key={cert.id} className="hover:bg-muted/50 dark:hover:bg-gray-800/50">
                                                <TableCell className="font-medium dark:text-gray-200">
                                                    <div className="flex items-center gap-2">
                                                        <FileText className="h-4 w-4 text-blue-500" />
                                                        {cert.certificate_number}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="dark:text-gray-300">#{cert.job_number}</TableCell>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium dark:text-gray-200">{cert.tool.name}</p>
                                                        <p className="text-xs text-muted-foreground dark:text-gray-400">
                                                            {cert.tool.manufacturer} {cert.tool.model}
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="dark:text-gray-300">{cert.technician.name}</TableCell>
                                                <TableCell className="dark:text-gray-300">
                                                    {cert.completed_date 
                                                        ? new Date(cert.completed_date).toLocaleDateString()
                                                        : 'N/A'}
                                                </TableCell>
                                                <TableCell>
                                                    {getResultBadge(cert.is_within_tolerance)}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link href={`/calibration/jobs/${cert.id}/certificate`}>
                                                            <Download className="h-4 w-4" />
                                                            <span className="sr-only">Download Certificate</span>
                                                        </Link>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Pagination */}
                            {certificates.last_page > 1 && (
                                <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        Showing {certificates.data.length} of {certificates.total} certificates
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handlePageChange(certificates.current_page - 1)}
                                            disabled={certificates.current_page === 1}
                                        >
                                            Previous
                                        </Button>
                                        
                                        <div className="flex items-center space-x-1">
                                            {Array.from({ length: Math.min(5, certificates.last_page) }, (_, i) => {
                                                let pageNum;
                                                const current = certificates.current_page;
                                                const last = certificates.last_page;
                                                
                                                if (last <= 5) {
                                                    pageNum = i + 1;
                                                } else if (current <= 3) {
                                                    pageNum = i + 1;
                                                } else if (current >= last - 2) {
                                                    pageNum = last - 4 + i;
                                                } else {
                                                    pageNum = current - 2 + i;
                                                }
                                                
                                                if (pageNum > 0 && pageNum <= last) {
                                                    return (
                                                        <Button
                                                            key={pageNum}
                                                            variant={pageNum === current ? "default" : "outline"}
                                                            size="sm"
                                                            onClick={() => handlePageChange(pageNum)}
                                                            className="w-8 h-8 p-0"
                                                        >
                                                            {pageNum}
                                                        </Button>
                                                    );
                                                }
                                                return null;
                                            })}
                                        </div>
                                        
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handlePageChange(certificates.current_page + 1)}
                                            disabled={certificates.current_page === certificates.last_page}
                                        >
                                            Next
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-12">
                            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium mb-2 dark:text-gray-200">No certificates found</h3>
                            <p className="text-muted-foreground dark:text-gray-400">
                                {search ? 'No certificates match your search criteria.' : 'No certificates have been issued yet.'}
                            </p>
                            {search && (
                                <Button 
                                    variant="outline" 
                                    className="mt-4"
                                    onClick={handleClearSearch}
                                >
                                    Clear Search
                                </Button>
                            )}
                        </div>
                    )}
                </ShowPageCard>
            </ShowPageLayout>
        </AppLayout>
    );
}