import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
    Calendar, 
    Wrench, 
    Package, 
    Users,
    AlertTriangle,
    TrendingUp,
    ArrowRight,
    Clock,
    CheckCircle
} from 'lucide-react';
import { type PageProps, type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
];

interface DashboardProps extends PageProps {
    stats: {
        totalTools: number;
        activeTools: number;
        overdueCalibrations: number;
        dueThisMonth: number;
        totalParts: number;
        lowStockParts: number;
        totalCustomers: number;
        pendingJobs: number;
        completedThisMonth: number;
        calibrationSuccessRate: number;
    };
    recentActivities: Array<{
        id: string;
        type: 'calibration' | 'inventory' | 'customer';
        description: string;
        time: string;
        status?: string;
    }>;
    upcomingCalibrations: Array<{
        id: number;
        tool: string;
        due_date: string;
        days_left: number;
    }>;
}

export default function Dashboard({ stats, recentActivities, upcomingCalibrations }: DashboardProps) {
    const safeStats = stats || {
        totalTools: 0, activeTools: 0, overdueCalibrations: 0, dueThisMonth: 0,
        totalParts: 0, lowStockParts: 0, totalCustomers: 0, pendingJobs: 0,
        completedThisMonth: 0, calibrationSuccessRate: 0,
    };
    
    // THEME CONSTANTS: Targeting Gray 900 for dark mode surfaces
    const cardBase = "dark:bg-gray-900 dark:border-gray-800 border-slate-200 shadow-sm transition-all";
    const mutedText = "text-muted-foreground";

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex-1 space-y-6 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                    <p className={`text-sm ${mutedText}`}>
                        {new Date().toLocaleDateString('en-US', { 
                            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className={cardBase}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Tools</CardTitle>
                            <Wrench className={`h-4 w-4 ${mutedText}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeStats.totalTools}</div>
                            <p className={`text-xs ${mutedText}`}>
                                {safeStats.activeTools} active • {safeStats.overdueCalibrations} overdue
                            </p>
                        </CardContent>
                    </Card>

                    <Card className={cardBase}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Parts Inventory</CardTitle>
                            <Package className={`h-4 w-4 ${mutedText}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeStats.totalParts}</div>
                            <p className={`text-xs ${mutedText}`}>{safeStats.lowStockParts} low stock items</p>
                        </CardContent>
                    </Card>

                    <Card className={cardBase}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Customers</CardTitle>
                            <Users className={`h-4 w-4 ${mutedText}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeStats.totalCustomers}</div>
                            <p className={`text-xs ${mutedText}`}>Active accounts</p>
                        </CardContent>
                    </Card>

                    <Card className={cardBase}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Jobs</CardTitle>
                            <Clock className={`h-4 w-4 ${mutedText}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeStats.pendingJobs}</div>
                            <p className={`text-xs ${mutedText}`}>{safeStats.completedThisMonth} completed</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Alerts as Custom Gray 900 Cards */}
                {(safeStats.overdueCalibrations > 0 || safeStats.lowStockParts > 0) && (
                    <div className="grid gap-4 md:grid-cols-2">
                        {safeStats.overdueCalibrations > 0 && (
                            <div className="dark:bg-gray-900 dark:border-red-900/30 border border-red-100 bg-red-50/50 rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <AlertTriangle className="h-5 w-5 text-red-500 mr-3" />
                                    <div>
                                        <h3 className="text-sm font-bold text-red-600 dark:text-red-400">
                                            {safeStats.overdueCalibrations} Overdue
                                        </h3>
                                        <p className="text-xs text-muted-foreground">Calibration required immediately.</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="hover:bg-red-500/10" asChild>
                                    <Link href="/tools?filter=overdue">Resolve <ArrowRight className="ml-2 h-3 w-3" /></Link>
                                </Button>
                            </div>
                        )}
                        {safeStats.lowStockParts > 0 && (
                            <div className="dark:bg-gray-900 dark:border-yellow-900/30 border border-yellow-100 bg-yellow-50/50 rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <Package className="h-5 w-5 text-yellow-500 mr-3" />
                                    <div>
                                        <h3 className="text-sm font-bold text-yellow-600 dark:text-yellow-400">
                                            {safeStats.lowStockParts} Low Stock
                                        </h3>
                                        <p className="text-xs text-muted-foreground">Inventory replenishment needed.</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="hover:bg-yellow-500/10" asChild>
                                    <Link href="/inventory?filter=low-stock">View <ArrowRight className="ml-2 h-3 w-3" /></Link>
                                </Button>
                            </div>
                        )}
                    </div>
                )}

                {/* Detailed Sections */}
                <div className="grid gap-4 md:grid-cols-7">
                    <Card className={`${cardBase} md:col-span-3`}>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <Calendar className="mr-2 h-4 w-4 text-blue-500" />
                                Upcoming Calibrations
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {(upcomingCalibrations || []).map((cal) => (
                                    <div key={cal.id} className="flex items-center justify-between p-3 dark:bg-black/20 border dark:border-gray-800 rounded-lg">
                                        <div>
                                            <p className="font-semibold text-sm">{cal.tool}</p>
                                            <p className="text-xs text-muted-foreground">Due: {new Date(cal.due_date).toLocaleDateString()}</p>
                                        </div>
                                        <span className={`text-xs font-mono font-bold px-2 py-1 rounded ${cal.days_left <= 7 ? 'text-red-500 bg-red-500/10' : 'text-green-500 bg-green-500/10'}`}>
                                            {cal.days_left}d
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className={`${cardBase} md:col-span-4`}>
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <TrendingUp className="mr-2 h-4 w-4 text-purple-500" />
                                Systems Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {(recentActivities || []).map((activity) => (
                                    <div key={activity.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                                        <div className="mt-1">
                                            {activity.type === 'calibration' ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Package className="h-4 w-4 text-blue-500" />}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">{activity.description}</p>
                                            <p className="text-xs text-muted-foreground">{new Date(activity.time).toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}