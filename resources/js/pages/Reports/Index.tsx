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
    FileText
} from 'lucide-react';

interface ReportsProps extends PageProps {
    summary: {
        totalCalibrations: number;
        completedThisMonth: number;
        overdueCount: number;
        toolsCount: number;
        partsCount: number;
        customersCount: number;
        inventoryValue: number;
    };
}

export default function ReportsIndex({ summary }: ReportsProps) {
    const reports = [
        {
            title: 'Calibration Summary',
            description: 'Overview of all calibration activities',
            icon: BarChart3,
            href: '/reports/calibration-summary',
            color: 'text-blue-500',
            bgColor: 'bg-blue-100',
        },
        {
            title: 'Inventory Value Report',
            description: 'Current stock value and movement analysis',
            icon: Package,
            href: '/reports/inventory-value',
            color: 'text-green-500',
            bgColor: 'bg-green-100',
        },
        {
            title: 'Customer History',
            description: 'Customer service history and statistics',
            icon: Users,
            href: '/reports/customer-history',
            color: 'text-purple-500',
            bgColor: 'bg-purple-100',
        },
        {
            title: 'Tool Utilization',
            description: 'Tool usage and calibration frequency',
            icon: Wrench,
            href: '/reports/tool-utilization',
            color: 'text-orange-500',
            bgColor: 'bg-orange-100',
        },
        {
            title: 'Monthly Trends',
            description: 'Monthly calibration and revenue trends',
            icon: TrendingUp,
            href: '/reports/trends',
            color: 'text-pink-500',
            bgColor: 'bg-pink-100',
        },
        {
            title: 'Certificate Log',
            description: 'Complete log of all calibration certificates',
            icon: FileText,
            href: '/reports/certificates',
            color: 'text-indigo-500',
            bgColor: 'bg-indigo-100',
        },
    ];

    return (
        <AppLayout>
            <Head title="Reports" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Reports</h2>
                    <Button variant="outline">
                        <Calendar className="mr-2 h-4 w-4" />
                        Select Date Range
                    </Button>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Calibrations</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{summary.totalCalibrations}</div>
                            <p className="text-xs text-muted-foreground">
                                {summary.completedThisMonth} this month
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">{summary.overdueCount}</div>
                            <p className="text-xs text-muted-foreground">
                                Require immediate attention
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${summary.inventoryValue.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                {summary.partsCount} parts in stock
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{summary.customersCount}</div>
                            <p className="text-xs text-muted-foreground">
                                {summary.toolsCount} active tools
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Report Grid */}
                <div className="grid gap-4 md:grid-cols-3">
                    {reports.map((report) => (
                        <Link key={report.href} href={report.href}>
                            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="p-6">
                                    <div className="flex items-start space-x-4">
                                        <div className={`p-3 rounded-lg ${report.bgColor}`}>
                                            <report.icon className={`h-6 w-6 ${report.color}`} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold">{report.title}</h3>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {report.description}
                                            </p>
                                            <div className="mt-4 flex items-center text-sm text-primary">
                                                Generate Report
                                                <Download className="ml-2 h-4 w-4" />
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                {/* Recent Reports */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recently Generated Reports</CardTitle>
                        <CardDescription>
                            Your last 5 generated reports
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                                    <div className="flex items-center space-x-4">
                                        <FileText className="h-4 w-4 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm font-medium">
                                                Calibration Summary Report - March 2024
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Generated 2 days ago
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}