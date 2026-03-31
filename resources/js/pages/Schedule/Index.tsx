import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useState, useEffect, useCallback } from 'react';
import { 
    Calendar as CalendarIcon, 
    ChevronLeft, 
    ChevronRight, 
    Filter,
    Clock,
    Wrench,
    CheckCircle,
    AlertCircle,
    Users,
    Plus,
    Search,
    MoreVertical,
    Eye,
    Edit,
    Trash2,
    Copy,
    XCircle,
    Loader2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { StatusGrid, StatusConfig } from '@/components/layouts/index/status-grid';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import { DataCard } from '@/components/pages/data-card';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Utility function to truncate text
const truncateText = (text: string | null | undefined, maxLength: number = 30): string => {
    if (!text) return 'N/A';
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
};

// Status configuration with dark mode support (matching discount component pattern)
const STATUS_CONFIG: Record<string, StatusConfig> = {
    pending: {
        label: 'Pending',
        badge: 'bg-yellow-50 dark:bg-yellow-950/50 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900/50',
        dot: 'bg-yellow-500 dark:bg-yellow-400',
        icon: Clock,
        iconColor: 'text-yellow-500 dark:text-yellow-400',
        bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
        textColor: 'text-yellow-700 dark:text-yellow-400',
        borderColor: 'border-yellow-200 dark:border-yellow-800',
    },
    in_progress: {
        label: 'In Progress',
        badge: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        icon: Wrench,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    completed: {
        label: 'Completed',
        badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50',
        dot: 'bg-emerald-500 dark:bg-emerald-400',
        icon: CheckCircle,
        iconColor: 'text-emerald-500 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        textColor: 'text-emerald-700 dark:text-emerald-400',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    cancelled: {
        label: 'Cancelled',
        badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        icon: XCircle,
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
};

type JobStatus = keyof typeof STATUS_CONFIG;

interface Technician {
    id: number;
    name: string;
}

interface Job {
    id: number;
    job_number: string;
    title: string;
    start_time: string;
    end_time: string;
    status: JobStatus;
    technician: Technician;
    customer: { name: string };
    vehicle: { make: string; model: string; license_plate: string };
}

interface ScheduleIndexProps extends PageProps {
    technicians: Technician[];
    jobs: {
        data: Job[];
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
        technician_id?: string;
        date_range?: string;
    };
    summary?: {
        total_jobs: number;
        pending_jobs: number;
        in_progress_jobs: number;
        completed_jobs: number;
        cancelled_jobs: number;
        overdue_jobs: number;
    };
}

export default function ScheduleIndex({ jobs, technicians, filters, summary }: ScheduleIndexProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [technicianFilter, setTechnicianFilter] = useState(filters.technician_id || 'all');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
    const [isSearching, setIsSearching] = useState(false);
    const [viewType, setViewType] = useLocalStorage<ViewMode>('schedule-view', 'list');

    // Helper function to get status badge (matching discount component pattern)
    const getStatusBadge = (status: JobStatus) => {
        const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (status: JobStatus) => {
        const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
        return <StatusBadge status={status} config={config} variant="pill" />;
    };

    // Handle search with debounce (matching discount component)
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                handleFilterChange();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const handleFilterChange = useCallback((additionalParams = {}) => {
        setIsSearching(true);
        const params: any = {
            search: search || undefined,
            status: statusFilter !== 'all' ? statusFilter : undefined,
            technician_id: technicianFilter !== 'all' ? technicianFilter : undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/schedule', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    }, [search, statusFilter, technicianFilter, filters.search]);

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        handleFilterChange({ status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleTechnicianChange = (value: string) => {
        setTechnicianFilter(value);
        handleFilterChange({ technician_id: value !== 'all' ? value : undefined, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('all');
        setTechnicianFilter('all');
        router.get('/schedule', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        statusFilter !== 'all' && 'status',
        technicianFilter !== 'all' && 'technician',
    ].filter(Boolean).length;

    // Date navigation functions
    const previousPeriod = useCallback(() => {
        const newDate = new Date(selectedDate);
        if (viewMode === 'day') newDate.setDate(selectedDate.getDate() - 1);
        if (viewMode === 'week') newDate.setDate(selectedDate.getDate() - 7);
        if (viewMode === 'month') newDate.setMonth(selectedDate.getMonth() - 1);
        setSelectedDate(newDate);
    }, [selectedDate, viewMode]);

    const nextPeriod = useCallback(() => {
        const newDate = new Date(selectedDate);
        if (viewMode === 'day') newDate.setDate(selectedDate.getDate() + 1);
        if (viewMode === 'week') newDate.setDate(selectedDate.getDate() + 7);
        if (viewMode === 'month') newDate.setMonth(selectedDate.getMonth() + 1);
        setSelectedDate(newDate);
    }, [selectedDate, viewMode]);

    const getDateRangeText = () => {
        if (viewMode === 'day') {
            return selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }
        if (viewMode === 'week') {
            const startOfWeek = new Date(selectedDate);
            startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            return `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
        }
        return selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    };

    // Action handlers (matching discount component pattern)
    const handleView = (jobId: number) => {
        router.get(`/calibration/jobs/${jobId}`);
    };

    const handleEdit = (jobId: number) => {
        router.get(`/calibration/jobs/${jobId}/edit`);
    };

    const handleDuplicate = (jobId: number) => {
        router.post(`/calibration/jobs/${jobId}/duplicate`);
    };

    const handleDelete = (jobId: number) => {
        if (confirm('Are you sure you want to delete this job?')) {
            router.delete(`/calibration/jobs/${jobId}`);
        }
    };

    const handleStatusChangeDirect = (job: Job, newStatus: JobStatus) => {
        router.put(`/calibration/jobs/${job.id}`, {
            ...job,
            status: newStatus
        });
    };

    // Filter options for the search bar (matching discount component pattern)
    const filterOptions = [
        {
            key: 'status',
            label: 'Status',
            type: 'select' as const,
            options: Object.entries(STATUS_CONFIG).map(([value, config]) => ({
                value,
                label: config.label,
            })),
        },
        {
            key: 'technician_id',
            label: 'Technician',
            type: 'select' as const,
            options: technicians.map(tech => ({
                value: tech.id.toString(),
                label: tech.name,
            })),
        },
    ];

    // Table columns configuration with dropdown menu for actions (matching discount component pattern)
    const columns = [
        {
            key: 'job_number',
            header: 'Job #',
            cell: (job: Job) => (
                <div>
                    <Link href={`/calibration/jobs/${job.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                        {job.job_number}
                    </Link>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        {truncateText(job.title, 40)}
                    </div>
                </div>
            ),
        },
        {
            key: 'customer',
            header: 'Customer',
            cell: (job: Job) => (
                <div className="text-sm text-gray-700 dark:text-gray-300">
                    {job.customer.name}
                </div>
            ),
            className: 'w-[180px]',
        },
        {
            key: 'vehicle',
            header: 'Vehicle',
            cell: (job: Job) => (
                <div className="text-sm text-gray-700 dark:text-gray-300">
                    {job.vehicle.make} {job.vehicle.model}
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                        {job.vehicle.license_plate}
                    </div>
                </div>
            ),
            className: 'w-[180px]',
        },
        {
            key: 'technician',
            header: 'Technician',
            cell: (job: Job) => (
                <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                    <Users className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                    {job.technician.name}
                </div>
            ),
            className: 'w-[150px]',
        },
        {
            key: 'datetime',
            header: 'Date & Time',
            cell: (job: Job) => (
                <div className="space-y-1">
                    <div className="flex items-center text-xs text-gray-700 dark:text-gray-300">
                        <CalendarIcon className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                        <span>{new Date(job.start_time).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-700 dark:text-gray-300">
                        <Clock className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                        <span>
                            {new Date(job.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - 
                            {new Date(job.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                </div>
            ),
            className: 'w-[180px]',
        },
        {
            key: 'status',
            header: 'Status',
            cell: (job: Job) => getStatusBadge(job.status),
            className: 'w-[120px]',
        },
        {
            key: 'actions',
            header: 'Actions',
            cell: (job: Job) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => handleView(job.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEdit(job.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Job
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicate(job.id)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                        </DropdownMenuItem>
                        {job.status !== 'completed' && job.status !== 'cancelled' && (
                            <>
                                <DropdownMenuItem onClick={() => handleStatusChangeDirect(job, 'in_progress')}>
                                    <Wrench className="mr-2 h-4 w-4" />
                                    Mark In Progress
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChangeDirect(job, 'completed')}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Mark Completed
                                </DropdownMenuItem>
                            </>
                        )}
                        {job.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleStatusChangeDirect(job, 'cancelled')}>
                                <XCircle className="mr-2 h-4 w-4" />
                                Cancel Job
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                            onClick={() => handleDelete(job.id)}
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

    // Prepare summary counts for StatusGrid (matching discount component pattern)
    const summaryCounts = summary ? {
        pending: summary.pending_jobs || 0,
        in_progress: summary.in_progress_jobs || 0,
        completed: summary.completed_jobs || 0,
        cancelled: summary.cancelled_jobs || 0,
    } : undefined;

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
            <Head title="Schedule" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header - Matching discount component pattern */}
                <PageHeader
                    title="Calibration Schedule"
                    description="Manage and track technician schedules"
                    createButton={{
                        href: '/calibration/jobs/create',
                        label: 'Add Job',
                        mobileLabel: 'Add',
                    }}
                />

                {/* Summary Cards - Matching discount component styling */}
                {summary && (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Jobs</CardTitle>
                                <CalendarIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{summary.total_jobs || 0}</div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    {summary.pending_jobs || 0} pending
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">In Progress</CardTitle>
                                <Wrench className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{summary.in_progress_jobs || 0}</div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Active jobs
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Completed</CardTitle>
                                <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{summary.completed_jobs || 0}</div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    This period
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Overdue</CardTitle>
                                <AlertCircle className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">{summary.overdue_jobs || 0}</div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Need attention</p>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Status Summary Cards - Matching discount component */}
                {summaryCounts && (
                    <StatusGrid
                        statusConfigs={STATUS_CONFIG}
                        counts={summaryCounts}
                        activeStatus={statusFilter !== 'all' ? statusFilter : undefined}
                        onStatusClick={handleStatusChange}
                    />
                )}

                {/* Calendar Controls - Integrated into DataTableLayout */}
                <DataTableLayout
                    title="Job Schedule"
                    searchPlaceholder="Search by job number, customer, vehicle..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        status: statusFilter,
                        technician_id: technicianFilter,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'status') {
                            handleStatusChange(value);
                        } else if (key === 'technician_id') {
                            handleTechnicianChange(value);
                        }
                    }}
                    onClearFilters={clearFilters}
                    activeFiltersCount={activeFiltersCount}
                    isSearching={isSearching}
                    viewMode={viewType}
                    onViewModeChange={setViewType}
                    headerActions={
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                                <Button 
                                    variant="outline" 
                                    size="icon" 
                                    onClick={previousPeriod}
                                    className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <Button 
                                    variant="outline" 
                                    onClick={() => setSelectedDate(new Date())}
                                    className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    Today
                                </Button>
                                <Button 
                                    variant="outline" 
                                    size="icon" 
                                    onClick={nextPeriod}
                                    className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100 ml-2">
                                {getDateRangeText()}
                            </span>
                            <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)} className="ml-4">
                                <TabsList className="bg-gray-100 dark:bg-gray-900">
                                    <TabsTrigger 
                                        value="day" 
                                        className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-100"
                                    >
                                        Day
                                    </TabsTrigger>
                                    <TabsTrigger 
                                        value="week" 
                                        className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-100"
                                    >
                                        Week
                                    </TabsTrigger>
                                    <TabsTrigger 
                                        value="month" 
                                        className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-100"
                                    >
                                        Month
                                    </TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                    }
                >
                    {/* Calendar Views - Using consistent styling */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                        {(() => {
                            const visibleJobs = jobs.data.filter(job => {
                                // Apply filters to calendar view
                                if (statusFilter !== 'all' && job.status !== statusFilter) return false;
                                if (technicianFilter !== 'all' && job.technician.id.toString() !== technicianFilter) return false;
                                
                                const jobDate = new Date(job.start_time);
                                if (viewMode === 'day') return jobDate.toDateString() === selectedDate.toDateString();
                                if (viewMode === 'week') {
                                    const startOfWeek = new Date(selectedDate);
                                    startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());
                                    const endOfWeek = new Date(startOfWeek);
                                    endOfWeek.setDate(startOfWeek.getDate() + 6);
                                    return jobDate >= startOfWeek && jobDate <= endOfWeek;
                                }
                                if (viewMode === 'month') {
                                    return jobDate.getMonth() === selectedDate.getMonth() && 
                                           jobDate.getFullYear() === selectedDate.getFullYear();
                                }
                                return true;
                            });

                            if (visibleJobs.length === 0) {
                                return (
                                    <EmptyState
                                        icon={CalendarIcon}
                                        title="No jobs scheduled for this period"
                                        description="Try changing the date range or filters"
                                        showClearFilters={activeFiltersCount > 0}
                                        onClearFilters={clearFilters}
                                    />
                                );
                            }

                            // Day View
                            if (viewMode === 'day') {
                                return (
                                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                        {Array.from({ length: 10 }, (_, i) => i + 8).map((hour) => {
                                            const hourJobs = visibleJobs.filter(j => new Date(j.start_time).getHours() === hour);
                                            return (
                                                <div key={hour} className="flex min-h-[80px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                    <div className="w-20 p-4 text-sm text-gray-500 dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                                                        {hour}:00
                                                    </div>
                                                    <div className="flex-1 p-2 space-y-2">
                                                        {hourJobs.map(job => (
                                                            <div 
                                                                key={job.id} 
                                                                onClick={() => handleView(job.id)} 
                                                                className="bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 border-l-4 border-gray-900 dark:border-gray-100 p-3 rounded cursor-pointer transition-all hover:shadow-md"
                                                            >
                                                                <div className="flex items-center justify-between flex-wrap gap-2">
                                                                    <div className="flex-1">
                                                                        <div className="flex items-center gap-2 mb-1">
                                                                            <p className="font-bold text-gray-900 dark:text-gray-100">
                                                                                {job.job_number}
                                                                            </p>
                                                                            {getStatusPill(job.status)}
                                                                        </div>
                                                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                                                            {job.customer.name} • {job.vehicle.make} {job.vehicle.model}
                                                                        </p>
                                                                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                                                            Technician: {job.technician.name}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            }

                            // Week View
                            if (viewMode === 'week') {
                                return (
                                    <div className="grid grid-cols-7 border-t border-l border-gray-200 dark:border-gray-700">
                                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => {
                                            const date = new Date(selectedDate);
                                            date.setDate(selectedDate.getDate() - selectedDate.getDay() + index);
                                            const isToday = date.toDateString() === new Date().toDateString();
                                            const dayJobs = visibleJobs.filter(j => new Date(j.start_time).toDateString() === date.toDateString());
                                            
                                            return (
                                                <div 
                                                    key={day} 
                                                    className={cn(
                                                        "min-h-[200px] border-r border-b border-gray-200 dark:border-gray-700 p-2",
                                                        isToday && "bg-gray-50 dark:bg-gray-700/30"
                                                    )}
                                                >
                                                    <div className="text-center mb-4">
                                                        <div className={cn(
                                                            "text-sm font-bold mb-1",
                                                            isToday ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
                                                        )}>
                                                            {day}
                                                        </div>
                                                        <div className={cn(
                                                            "text-xs w-6 h-6 flex items-center justify-center mx-auto rounded-full",
                                                            isToday && "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
                                                        )}>
                                                            {date.getDate()}
                                                        </div>
                                                    </div>
                                                    <div className="space-y-1">
                                                        {dayJobs.map(job => (
                                                            <div 
                                                                key={job.id} 
                                                                onClick={() => handleView(job.id)} 
                                                                className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-2 rounded text-xs cursor-pointer border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 truncate transition-colors"
                                                                title={`${job.job_number} - ${job.customer.name}`}
                                                            >
                                                                {job.job_number}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            }

                            // Month View
                            return (
                                <div className="grid grid-cols-7 border-t border-l border-gray-200 dark:border-gray-700">
                                    {Array.from({ length: 42 }, (_, i) => {
                                        const date = new Date(selectedDate);
                                        date.setDate(1 - new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1).getDay() + i);
                                        const isCurrentMonth = date.getMonth() === selectedDate.getMonth();
                                        const isToday = date.toDateString() === new Date().toDateString();
                                        const dayJobs = visibleJobs.filter(j => new Date(j.start_time).toDateString() === date.toDateString());
                                        
                                        return (
                                            <div 
                                                key={i} 
                                                className={cn(
                                                    "border-r border-b border-gray-200 dark:border-gray-700 p-2 min-h-[100px] transition-colors",
                                                    !isCurrentMonth && "bg-gray-50 dark:bg-gray-800/50 text-gray-400 dark:text-gray-600",
                                                    isToday && "bg-gray-50 dark:bg-gray-700/30"
                                                )}
                                            >
                                                <div className={cn(
                                                    "text-right text-xs mb-2 font-medium",
                                                    isCurrentMonth ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-600",
                                                    isToday && "font-bold text-gray-900 dark:text-gray-100"
                                                )}>
                                                    {date.getDate()}
                                                </div>
                                                <div className="space-y-1">
                                                    {dayJobs.slice(0, 3).map(job => (
                                                        <div 
                                                            key={job.id} 
                                                            onClick={() => handleView(job.id)} 
                                                            className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-1 rounded text-[10px] cursor-pointer truncate border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 transition-colors"
                                                            title={`${job.job_number} - ${job.customer.name}`}
                                                        >
                                                            {job.job_number}
                                                        </div>
                                                    ))}
                                                    {dayJobs.length > 3 && (
                                                        <div className="text-[10px] text-gray-500 dark:text-gray-400 text-center">
                                                            +{dayJobs.length - 3} more
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            );
                        })()}
                    </div>

                    {/* Legend - Matching discount component styling */}
                    <div className="flex flex-wrap items-center justify-end gap-4 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest font-semibold pt-4">
                        {Object.entries(STATUS_CONFIG).map(([key, config]) => (
                            <div key={key} className="flex items-center gap-1.5">
                                <div className={cn("w-2 h-2 rounded-full", {
                                    'bg-yellow-500': key === 'pending',
                                    'bg-blue-500': key === 'in_progress',
                                    'bg-emerald-500': key === 'completed',
                                    'bg-rose-500': key === 'cancelled',
                                })} />
                                <span>{config.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Pagination - Matching discount component */}
                    <Pagination
                        currentPage={jobs.current_page}
                        lastPage={jobs.last_page}
                        total={jobs.total}
                        from={jobs.from}
                        to={jobs.to}
                        onPageChange={(page) => handleFilterChange({ page })}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}