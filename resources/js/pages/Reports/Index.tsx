import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
    BarChart3, 
    Download, 
    Calendar, 
    Wrench, 
    Package, 
    Users,
    TrendingUp,
    FileText,
    AlertCircle,
    DollarSign
} from 'lucide-react';
import { useState } from 'react';

// Import reusable components
import { PageHeader } from '@/components/layouts/index/page-header';
import { EmptyState } from '@/components/ui/empty-state';

// Icon mapping
const iconMap: Record<string, any> = {
    BarChart3,
    Package,
    Users,
    Wrench,
    TrendingUp,
    FileText,
    DollarSign,
};

interface ReportsProps extends PageProps {
    reports?: Array<{
        id: number;
        title: string;
        description: string;
        type: string;
        icon: string;
        color: string;
        bg_color: string;
        route: string;
        stats: Array<{ label: string; value: string | number }>;
    }>;
    summary: {
        totalCalibrations: number;
        completedThisMonth: number;
        overdueCount: number;
        toolsCount: number;
        partsCount: number;
        customersCount: number;
        inventoryValue: number;
        lowStockCount?: number;
    };
    recentReports?: Array<{
        id: number;
        name: string;
        generated_at: string;
        type: string;
    }>;
}

// Helper function to format date
const formatDate = (dateString: string) => {
    if (!dateString) return 'Unknown date';
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
};

export default function ReportsIndex({ reports = [], summary, recentReports = [] }: ReportsProps) {
    const [dateRange, setDateRange] = useState('30days');

    const handleDateRangeSelect = () => {
        // This would typically open a date picker modal
        console.log('Select date range');
    };

    const handleDownloadReport = (reportType: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = `/reports/download/${reportType}?format=pdf`;
    };

    const getIcon = (iconName: string) => {
        return iconMap[iconName] || FileText;
    };

    // Date range options for the header action
    const dateRangeOptions = [
        { value: '7days', label: 'Last 7 Days' },
        { value: '30days', label: 'Last 30 Days' },
        { value: '90days', label: 'Last 90 Days' },
        { value: 'year', label: 'This Year' },
    ];

    return (
        <AppLayout>
            <Head title="Reports" />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 bg-gray-50 dark:bg-gray-950">
                {/* Header */}
                <PageHeader
                    title="Reports & Analytics"
                    description="Generate and download comprehensive reports about your calibration operations"
                    actions={
                        <Button 
                            variant="outline" 
                            onClick={handleDateRangeSelect}
                            className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            <Calendar className="mr-2 h-4 w-4" />
                            Last 30 Days
                        </Button>
                    }
                />

                {/* Alert for overdue items */}
                {summary?.overdueCount > 0 && (
                    <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-start">
                        <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div className="flex-1">
                            <h3 className="text-sm font-medium text-red-800 dark:text-red-400">
                                {summary.overdueCount} calibration{summary.overdueCount > 1 ? 's are' : ' is'} overdue
                            </h3>
                            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                                Please review the tool utilization report for details and take necessary action.
                            </p>
                        </div>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="ml-auto bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300"
                            asChild
                        >
                            <Link href="/reports/tool-utilization">
                                View Details
                            </Link>
                        </Button>
                    </div>
                )}

                {/* Summary Cards */}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="dark:bg-gray-800 dark:border-gray-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Calibrations</CardTitle>
                            <BarChart3 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{summary?.totalCalibrations || 0}</div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {summary?.completedThisMonth || 0} completed this month
                            </p>
                            <div className="mt-3 h-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-blue-500 dark:bg-blue-400 rounded-full" 
                                    style={{ width: `${((summary?.completedThisMonth || 0) / ((summary?.totalCalibrations || 1))) * 100}%` }}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="dark:bg-gray-800 dark:border-gray-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Overdue</CardTitle>
                            <AlertCircle className="h-4 w-4 text-red-500 dark:text-red-400" />
                        </CardHeader>
                        <CardContent>
                            <div className={`text-2xl font-bold ${(summary?.overdueCount || 0) > 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>
                                {summary?.overdueCount || 0}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Require immediate attention
                            </p>
                            {(summary?.overdueCount || 0) > 0 && (
                                <div className="mt-3 text-xs text-red-600 dark:text-red-400 font-medium">
                                    ⚠️ Action required
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="dark:bg-gray-800 dark:border-gray-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Inventory Value</CardTitle>
                            <Package className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                ${(summary?.inventoryValue || 0).toLocaleString()}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {summary?.partsCount || 0} parts in stock
                                {summary?.lowStockCount ? ` (${summary.lowStockCount} low)` : ''}
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="dark:bg-gray-800 dark:border-gray-700">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Customers</CardTitle>
                            <Users className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{summary?.customersCount || 0}</div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {summary?.toolsCount || 0} active tools
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Report Grid */}
                {reports && reports.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {reports.map((report) => {
                            const IconComponent = getIcon(report.icon);
                            return (
                                <Link key={report.id} href={report.route} className="block">
                                    <Card className="hover:shadow-lg transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-600 h-full dark:bg-gray-800 dark:border-gray-700">
                                        <CardContent className="p-6">
                                            <div className="flex items-start space-x-4">
                                                <div className={`p-3 rounded-lg ${report.bg_color} dark:bg-opacity-20`}>
                                                    <IconComponent className={`h-6 w-6 ${report.color} dark:opacity-90`} />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{report.title}</h3>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                                                        {report.description}
                                                    </p>
                                                    
                                                    {/* Stats from database */}
                                                    {report.stats && report.stats.length > 0 && (
                                                        <div className="grid grid-cols-2 gap-2 mt-4">
                                                            {report.stats.map((stat, index) => (
                                                                <div key={index}>
                                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
                                                                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{stat.value}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}

                                                    <div className="mt-4 flex items-center justify-between">
                                                        <span className="text-xs text-blue-600 dark:text-blue-400">Generate Report</span>
                                                        <Button 
                                                            variant="ghost" 
                                                            size="sm"
                                                            className="h-8 w-8 p-0 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                                            onClick={(e) => handleDownloadReport(report.type, e)}
                                                        >
                                                            <Download className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <EmptyState
                        icon={FileText}
                        title="No Reports Available"
                        description="Reports will appear here once they are configured in the system."
                        className="dark:bg-gray-800 dark:border-gray-700"
                    />
                )}

                {/* Recent Reports */}
                {recentReports && recentReports.length > 0 && (
                    <Card className="dark:bg-gray-800 dark:border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-gray-900 dark:text-gray-100">Recently Generated Reports</CardTitle>
                            <CardDescription className="text-gray-500 dark:text-gray-400">
                                Your last {recentReports.length} generated reports
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentReports.map((report) => (
                                    <div key={report.id} className="flex items-center justify-between py-2 border-b last:border-0 border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center space-x-4">
                                            <FileText className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                    {report.name}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    Generated {formatDate(report.generated_at)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Button 
                                                variant="ghost" 
                                                size="sm"
                                                onClick={() => window.location.href = `/reports/download/${report.type}?format=pdf`}
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                            >
                                                <Download className="h-4 w-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="sm"
                                                asChild
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                            >
                                                <Link href={`/reports/${report.type}`}>
                                                    View
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}