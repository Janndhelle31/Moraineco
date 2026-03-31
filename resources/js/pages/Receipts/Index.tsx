import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';
import {
    Receipt,
    Plus,
    Search,
    Eye,
    Printer,
    Download,
    MoreVertical,
    Loader2,
    Calendar,
    User,
    DollarSign,
    Copy
} from 'lucide-react';
import { useLocalStorage } from '@/components/pages/use-local-storage';
import { ViewMode } from '@/components/view-toggle';
import { DataCard } from '@/components/pages/data-card';
import { DataTableMobile } from '@/components/pages/data-table-mobile';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { DataTableLayout } from '@/components/layouts/index/data-table-layout';
import { Pagination } from '@/components/ui/pagination';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface ReceiptItem {
    id: number;
    receipt_number: string;
    type: 'sale' | 'service' | 'job' | 'estimate';
    status: 'draft' | 'pending' | 'completed' | 'paid' | 'cancelled' | 'refunded';
    date: string;
    customer_name: string;
    total: number;
    items_count: number;
}

interface Props extends PageProps {
    receipts: {
        data: ReceiptItem[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search?: string;
        type?: string;
        status?: string;
        date_from?: string;
        date_to?: string;
    };
    summary?: {
        total_receipts: number;
        total_sales: number;
        paid_count: number;
        pending_count: number;
    };
}

// Status configuration with dark mode support
const STATUS_CONFIG = {
    draft: {
        label: 'Draft',
        badge: 'bg-slate-100 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800/50',
        dot: 'bg-slate-500 dark:bg-slate-400',
        iconColor: 'text-slate-500 dark:text-slate-400',
        bgColor: 'bg-slate-50 dark:bg-slate-900/30',
        textColor: 'text-slate-700 dark:text-slate-400',
        borderColor: 'border-slate-200 dark:border-slate-700',
    },
    pending: {
        label: 'Pending',
        badge: 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-200 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
    completed: {
        label: 'Completed',
        badge: 'bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-200 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    paid: {
        label: 'Paid',
        badge: 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-200 dark:hover:bg-emerald-900/50',
        dot: 'bg-emerald-500 dark:bg-emerald-400',
        iconColor: 'text-emerald-500 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        textColor: 'text-emerald-700 dark:text-emerald-400',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    cancelled: {
        label: 'Cancelled',
        badge: 'bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-200 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
    refunded: {
        label: 'Refunded',
        badge: 'bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800 hover:bg-purple-200 dark:hover:bg-purple-900/50',
        dot: 'bg-purple-500 dark:bg-purple-400',
        iconColor: 'text-purple-500 dark:text-purple-400',
        bgColor: 'bg-purple-50 dark:bg-purple-950/30',
        textColor: 'text-purple-700 dark:text-purple-400',
        borderColor: 'border-purple-200 dark:border-purple-800',
    },
};

type ReceiptStatus = keyof typeof STATUS_CONFIG;

const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export default function ReceiptsIndex({ receipts, filters, summary }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [typeFilter, setTypeFilter] = useState(filters.type || 'all');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [dateRange, setDateRange] = useState({
        from: filters.date_from || '',
        to: filters.date_to || '',
    });
    const [isSearching, setIsSearching] = useState(false);
    const [viewMode, setViewMode] = useLocalStorage<ViewMode>('receipts-view', 'list');

    const getStatusBadge = (status: string) => {
        const config = STATUS_CONFIG[status as ReceiptStatus] || STATUS_CONFIG.draft;
        return <StatusBadge status={status} config={config} variant="badge" />;
    };

    const getStatusPill = (status: string) => {
        const config = STATUS_CONFIG[status as ReceiptStatus] || STATUS_CONFIG.draft;
        return <StatusBadge status={status} config={config} variant="pill" />;
    };

    const handlePageChange = (page: number) => {
        handleFilterChange({ page });
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                handleFilterChange();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    const handleFilterChange = (additionalParams = {}) => {
        setIsSearching(true);
        const params: any = {
            search: search || undefined,
            type: typeFilter !== 'all' ? typeFilter : undefined,
            status: statusFilter !== 'all' ? statusFilter : undefined,
            date_from: dateRange.from || undefined,
            date_to: dateRange.to || undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/receipts', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => setIsSearching(false),
        });
    };

    const handleTypeChange = (value: string) => {
        setTypeFilter(value);
        handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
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
        setTypeFilter('all');
        setStatusFilter('all');
        setDateRange({ from: '', to: '' });
        router.get('/receipts', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        typeFilter !== 'all' && 'type',
        statusFilter !== 'all' && 'status',
        dateRange.from && 'date_from',
        dateRange.to && 'date_to',
    ].filter(Boolean).length;

    const handleView = (id: number) => {
        router.get(`/receipts/${id}`);
    };

    const handlePrint = (id: number) => {
        router.get(`/receipts/${id}/print`);
    };

    const handleDownload = (id: number) => {
        router.get(`/receipts/${id}/pdf`);
    };

    const handleDuplicate = (id: number) => {
        router.post(`/receipts/${id}/duplicate`);
    };

    const handleEmail = (id: number) => {
        router.get(`/receipts/${id}/email`);
    };

    const filterOptions = [
        {
            key: 'type',
            label: 'Type',
            type: 'select' as const,
            options: [
                { value: 'sale', label: 'Sale' },
                { value: 'service', label: 'Service' },
                { value: 'job', label: 'Job' },
                { value: 'estimate', label: 'Estimate' },
            ],
        },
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
            key: 'date_from',
            label: 'From',
            type: 'date' as const,
        },
        {
            key: 'date_to',
            label: 'To',
            type: 'date' as const,
        },
    ];

    // Table columns configuration with dropdown menu for actions
    const columns = [
        {
            key: 'receipt_number',
            header: 'Receipt #',
            cell: (receipt: ReceiptItem) => (
                <Link href={`/receipts/${receipt.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                    {receipt.receipt_number}
                </Link>
            ),
            className: 'w-[120px]',
        },
        {
            key: 'type',
            header: 'Type',
            cell: (receipt: ReceiptItem) => (
                <span className="capitalize text-gray-700 dark:text-gray-300">{receipt.type}</span>
            ),
            className: 'w-[100px]',
        },
        {
            key: 'customer',
            header: 'Customer',
            cell: (receipt: ReceiptItem) => (
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                    <User className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                    {receipt.customer_name}
                </div>
            ),
        },
        {
            key: 'date',
            header: 'Date',
            cell: (receipt: ReceiptItem) => (
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                    <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                    {new Date(receipt.date).toLocaleDateString()}
                </div>
            ),
            className: 'w-[120px]',
        },
        {
            key: 'total',
            header: 'Total',
            cell: (receipt: ReceiptItem) => (
                <div className="flex items-center font-medium text-gray-900 dark:text-gray-100">
                    <DollarSign className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                    {formatCurrency(receipt.total)}
                </div>
            ),
            className: 'w-[100px]',
        },
        {
            key: 'status',
            header: 'Status',
            cell: (receipt: ReceiptItem) => getStatusBadge(receipt.status),
            className: 'w-[120px]',
        },
        {
            key: 'actions',
            header: 'Actions',
            cell: (receipt: ReceiptItem) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => handleView(receipt.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Receipt
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint(receipt.id)}>
                            <Printer className="mr-2 h-4 w-4" />
                            Print
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDownload(receipt.id)}>
                            <Download className="mr-2 h-4 w-4" />
                            Download PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicate(receipt.id)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEmail(receipt.id)}>
                            <Receipt className="mr-2 h-4 w-4" />
                            Email
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
            className: 'w-[80px] text-center',
        },
    ];

    if (!receipts || !receipts.data) {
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
            <Head title="Receipts" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Receipts"
                    description="View and manage all receipts and transactions"
                    createButton={{
                        href: '/receipts/create',
                        label: 'New Receipt',
                        mobileLabel: 'New',
                        icon: <Plus className="h-4 w-4" />,
                    }}
                />

                {/* Summary Cards */}
                {summary && (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Receipts</CardTitle>
                                <Receipt className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{summary.total_receipts}</div>
                            </CardContent>
                        </Card>
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Sales</CardTitle>
                                <DollarSign className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{formatCurrency(summary.total_sales)}</div>
                            </CardContent>
                        </Card>
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Paid</CardTitle>
                                <Receipt className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{summary.paid_count}</div>
                            </CardContent>
                        </Card>
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Pending</CardTitle>
                                <Receipt className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{summary.pending_count}</div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Main Data Table */}
                <DataTableLayout
                    title="All Receipts"
                    searchPlaceholder="Search by receipt #, customer..."
                    searchValue={search}
                    onSearchChange={setSearch}
                    onSearch={() => handleFilterChange({ page: 1 })}
                    filters={filterOptions}
                    filterValues={{
                        type: typeFilter,
                        status: statusFilter,
                        date_from: dateRange.from,
                        date_to: dateRange.to,
                    }}
                    onFilterChange={(key, value) => {
                        if (key === 'type') {
                            setTypeFilter(value);
                            handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
                        } else if (key === 'status') {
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                            {receipts.data.map((receipt) => (
                                <DataCard
                                    key={receipt.id}
                                    id={receipt.id}
                                    title={`#${receipt.receipt_number}`}
                                    subtitle={receipt.customer_name}
                                    statusBadge={getStatusPill(receipt.status)}
                                    metadata={[
                                        {
                                            icon: <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                                            label: 'Date',
                                            value: new Date(receipt.date).toLocaleDateString(),
                                        },
                                        {
                                            icon: <DollarSign className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                                            label: 'Total',
                                            value: formatCurrency(receipt.total),
                                        },
                                        {
                                            icon: <Receipt className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                                            label: 'Items',
                                            value: receipt.items_count.toString(),
                                        },
                                        {
                                            icon: <User className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                                            label: 'Type',
                                            value: receipt.type.charAt(0).toUpperCase() + receipt.type.slice(1),
                                        },
                                    ]}
                                    actions={{
                                        view: {
                                            label: 'View',
                                            onClick: () => handleView(receipt.id),
                                            icon: <Eye className="h-3 w-3" />
                                        },
                                        more: {
                                            label: 'More Actions',
                                            icon: <MoreVertical className="h-4 w-4" />,
                                            items: [
                                                {
                                                    label: 'Print',
                                                    onClick: () => handlePrint(receipt.id),
                                                    icon: <Printer className="h-4 w-4" />
                                                },
                                                {
                                                    label: 'Download PDF',
                                                    onClick: () => handleDownload(receipt.id),
                                                    icon: <Download className="h-4 w-4" />
                                                },
                                                {
                                                    label: 'Duplicate',
                                                    onClick: () => handleDuplicate(receipt.id),
                                                    icon: <Copy className="h-4 w-4" />
                                                },
                                                {
                                                    label: 'Email',
                                                    onClick: () => handleEmail(receipt.id),
                                                    icon: <Receipt className="h-4 w-4" />
                                                },
                                            ]
                                        }
                                    }}
                                    onClick={() => handleView(receipt.id)}
                                    className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
                                />
                            ))}
                        </div>
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <DataTableMobile
                            data={receipts.data}
                            columns={columns}
                            keyExtractor={(receipt) => receipt.id}
                            onRowClick={(receipt) => handleView(receipt.id)}
                            emptyState={
                                <EmptyState
                                    icon={Search}
                                    title="No receipts found"
                                    description={activeFiltersCount > 0 
                                        ? 'Try clearing your filters' 
                                        : 'Create your first receipt to get started'}
                                    showClearFilters={activeFiltersCount > 0}
                                    onClearFilters={clearFilters}
                                />
                            }
                        />
                    )}

                    {/* Pagination */}
                    <Pagination
                        currentPage={receipts.current_page}
                        lastPage={receipts.last_page}
                        total={receipts.total}
                        from={receipts.from}
                        to={receipts.to}
                        onPageChange={handlePageChange}
                        isDisabled={isSearching}
                    />
                </DataTableLayout>
            </div>
        </AppLayout>
    );
}