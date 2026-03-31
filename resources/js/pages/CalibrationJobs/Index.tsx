import { Head, router } from '@inertiajs/react';
import { PageProps, CalibrationJob, Tool, Customer } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';
import { Loader2, Search } from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { StatusGrid } from '@/components/layouts/index/status-grid';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status-badge';

// Import job-specific components
import { JOB_STATUS_CONFIG, JobStatus } from '@/components/calibration-jobs/job-list-config';
import { JobGridView } from '@/components/calibration-jobs/job-grid-view';
import { JobListView } from '@/components/calibration-jobs/job-list-view';
import { getJobFilterOptions } from '@/components/calibration-jobs/job-filters';

// Utility function to truncate text
const truncateText = (text: string | null | undefined, maxLength: number = 30): string => {
    if (!text) return 'N/A';
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
};

// Extended type for jobs with relationships
interface JobWithRelations extends Omit<CalibrationJob, 'tool' | 'customer'> {
    tool: (Pick<Tool, 'id' | 'name' | 'serial_number'> & { [key: string]: any }) | null;
    customer: (Pick<Customer, 'id' | 'name' | 'email'> & { [key: string]: any }) | null;
    technician?: {
        id: number;
        name: string;
    } | null;
}

interface CalibrationJobsProps extends PageProps {
    jobs: {
        data: JobWithRelations[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search?: string;
        status?: string;
        date_from?: string;
        date_to?: string;
    };
    statusCounts?: {
        pending: number;
        in_progress: number;
        completed: number;
        cancelled: number;
        failed: number;
    };
}

export default function CalibrationJobsIndex({ jobs, filters, statusCounts }: CalibrationJobsProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('calibration-jobs-view', 'list');
    const [dateRange, setDateRange] = useState({
        from: filters.date_from || '',
        to: filters.date_to || '',
    });

    // Helper functions
    const getStatusBadge = (status: string) => {
        const config = JOB_STATUS_CONFIG[status as JobStatus] || JOB_STATUS_CONFIG.pending;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (status: string) => {
        const config = JOB_STATUS_CONFIG[status as JobStatus] || JOB_STATUS_CONFIG.pending;
        return <StatusBadge status={status} config={config} variant="pill" />;
    };

    const handlePageChange = (page: number) => {
        handleFilterChange({ page });
    };

    // Handle search with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                handleFilterChange();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search, filters.search]);

    const handleFilterChange = (additionalParams = {}) => {
        setIsSearching(true);
        const params: any = {
            search: search || undefined,
            status: statusFilter !== 'all' ? statusFilter : undefined,
            date_from: dateRange.from || undefined,
            date_to: dateRange.to || undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/calibration/jobs', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleDateChange = (key: 'from' | 'to', value: string) => {
        setDateRange(prev => ({ ...prev, [key]: value }));
        handleFilterChange({ [key === 'from' ? 'date_from' : 'date_to']: value || undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('all');
        setDateRange({ from: '', to: '' });
        router.get('/calibration/jobs', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        statusFilter !== 'all' && 'status',
        dateRange.from && 'date_from',
        dateRange.to && 'date_to',
    ].filter(Boolean).length;

    // Action handlers
    const handleView = (jobId: number) => {
        router.get(`/calibration/jobs/${jobId}`);
    };

    const handleEdit = (jobId: number) => {
        router.get(`/calibration/jobs/${jobId}/edit`);
    };

    const handleDuplicate = (jobId: number) => {
        router.post(`/calibration/jobs/${jobId}/duplicate`);
    };

    const handleDownloadCertificate = (jobId: number) => {
        router.get(`/calibration/jobs/${jobId}/certificate/download`);
    };

    const handlePrint = (jobId: number) => {
        router.get(`/calibration/jobs/${jobId}/print`);
    };

    const handleDelete = (jobId: number) => {
        if (confirm('Are you sure you want to delete this calibration job?')) {
            router.delete(`/calibration/jobs/${jobId}`);
        }
    };

    const filterOptions = getJobFilterOptions();

    // Safe check for jobs data
    if (!jobs || !jobs.data) {
        return (
            <AppLayout>
                <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                    <Loader2 className="h-8 w-8 animate-spin text-gray-500 dark:text-gray-400" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <Head title="Calibration Jobs" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Calibration Jobs"
                    description="Manage and track all calibration jobs"
                    createButton={{
                        href: '/calibration/jobs/create',
                        label: 'New Job',
                        mobileLabel: 'New',
                    }}
                />

                {/* Status Summary Cards */}
                {statusCounts && (
                    <StatusGrid
                        statusConfigs={JOB_STATUS_CONFIG}
                        counts={statusCounts}
                        activeStatus={statusFilter !== 'all' ? statusFilter : undefined}
                        onStatusClick={handleStatusChange}
                    />
                )}

                {/* Main Data Table */}
                <DataTableLayout
                    title="Job List"
                    searchPlaceholder="Search by job #, tool, customer..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        status: statusFilter,
                        date_from: dateRange.from,
                        date_to: dateRange.to,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'status') {
                            setStatusFilter(value);
                            handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'date_from' || key === 'date_to') {
                            handleDateChange(key === 'date_from' ? 'from' : 'to', value);
                        }
                    }}
                    onClearFilters={clearFilters}
                    activeFiltersCount={activeFiltersCount}
                    isSearching={isSearching}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                >
                    {/* Grid View */}
                    {viewMode === 'grid' && (
                        <JobGridView
                            jobs={jobs.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onDownloadCertificate={handleDownloadCertificate}
                            onPrint={handlePrint}
                            onDelete={handleDelete}
                            getStatusPill={getStatusPill}
                        />
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <JobListView
                            jobs={jobs.data}
                            onView={handleView}
                            onEdit={handleEdit}
                            onDuplicate={handleDuplicate}
                            onDownloadCertificate={handleDownloadCertificate}
                            onPrint={handlePrint}
                            onDelete={handleDelete}
                            getStatusBadge={getStatusBadge}
                            activeFiltersCount={activeFiltersCount}
                            onClearFilters={clearFilters}
                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={jobs.current_page}
                        lastPage={jobs.last_page}
                        total={jobs.total}
                        from={jobs.from}
                        to={jobs.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}