import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie,
    Legend
} from 'recharts';
import { Download, TrendingUp, Activity, Calendar, Wrench } from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard
} from '@/components/layouts/show';

interface ToolUtilizationProps extends PageProps {
    tools: Array<{
        id: number;
        name: string;
        type: string;
        total_calibrations: number;
        last_calibration: string | null;
        status: string;
        days_until_due: number | null;
        manufacturer?: string;
        model?: string;
    }>;
    summary?: {
        total_tools: number;
        total_calibrations: number;
        active_tools: number;
        avg_calibrations_per_tool: number;
    };
}

export default function ToolUtilization({ tools, summary }: ToolUtilizationProps) {
    const chartData = tools.map(tool => ({
        name: tool.name.length > 20 ? tool.name.substring(0, 17) + '...' : tool.name,
        fullName: tool.name,
        calibrations: tool.total_calibrations,
        status: tool.status
    }));

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'active': return '#10b981';
            case 'inactive': return '#6b7280';
            case 'under_maintenance': return '#f59e0b';
            case 'retired': return '#ef4444';
            default: return '#6b7280';
        }
    };

    const getStatusLabel = (status: string) => {
        switch(status) {
            case 'active': return 'Active';
            case 'inactive': return 'Inactive';
            case 'under_maintenance': return 'Under Maintenance';
            case 'retired': return 'Retired';
            default: return status;
        }
    };

    // Calculate status distribution for pie chart
    const statusDistribution = Object.entries(
        tools.reduce((acc, tool) => {
            acc[tool.status] = (acc[tool.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    ).map(([status, count]) => ({
        name: getStatusLabel(status),
        value: count,
        color: getStatusColor(status)
    }));

    // Calculate statistics
    const totalTools = summary?.total_tools || tools.length;
    const totalCalibrations = summary?.total_calibrations || tools.reduce((sum, tool) => sum + tool.total_calibrations, 0);
    const activeTools = summary?.active_tools || tools.filter(tool => tool.status === 'active').length;
    const avgCalibrations = summary?.avg_calibrations_per_tool || (totalTools > 0 ? (totalCalibrations / totalTools).toFixed(1) : 0);
    
    // Find most and least used tools
    const mostUsed = [...tools].sort((a, b) => b.total_calibrations - a.total_calibrations)[0];
    const leastUsed = [...tools].sort((a, b) => a.total_calibrations - b.total_calibrations)[0];

    const handleExport = () => {
        router.get('/reports/tool-utilization/export');
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white dark:bg-gray-800 p-3 border rounded-lg shadow-lg dark:border-gray-700">
                    <p className="font-medium dark:text-gray-200">{data.fullName || data.name}</p>
                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                        Calibrations: <span className="font-bold text-blue-600 dark:text-blue-400">{data.calibrations}</span>
                    </p>
                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                        Status: <span style={{ color: getStatusColor(data.status) }}>{getStatusLabel(data.status)}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <AppLayout>
            <Head title="Tool Utilization Report" />

            <ShowPageLayout
                title="Tool Utilization Report"
                subtitle={`Analysis of ${totalTools} tools and ${totalCalibrations} total calibrations`}
                backUrl="/reports"
                actions={[
                    {
                        label: "Export Report",
                        onClick: handleExport,
                        icon: <Download className="h-4 w-4" />,
                        variant: "outline"
                    }
                ]}
            >
                {/* Summary Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <ShowPageCard title="Total Tools">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold dark:text-gray-100">{totalTools}</div>
                            <Wrench className="h-8 w-8 text-blue-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Active: {activeTools} | Inactive: {totalTools - activeTools}
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Total Calibrations">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold dark:text-gray-100">{totalCalibrations}</div>
                            <Activity className="h-8 w-8 text-green-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Lifetime calibrations
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Avg Calibrations per Tool">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold dark:text-gray-100">{avgCalibrations}</div>
                            <TrendingUp className="h-8 w-8 text-purple-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Average across all tools
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Most Used Tool">
                        <div className="space-y-1">
                            {mostUsed && (
                                <>
                                    <Link 
                                        href={`/tools/${mostUsed.id}`} 
                                        className="font-medium hover:underline dark:text-gray-100"
                                    >
                                        {mostUsed.name}
                                    </Link>
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        {mostUsed.total_calibrations} calibrations
                                    </p>
                                </>
                            )}
                        </div>
                    </ShowPageCard>
                </div>

                {/* Charts Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Calibrations by Tool Chart */}
                    <ShowPageCard title="Calibrations by Tool">
                        <div className="h-96">
                            {chartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData} margin={{ bottom: 100 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                        <XAxis 
                                            dataKey="name" 
                                            angle={-45} 
                                            textAnchor="end" 
                                            height={100}
                                            tick={{ fill: '#9ca3af', fontSize: 12 }}
                                        />
                                        <YAxis tick={{ fill: '#9ca3af' }} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Bar dataKey="calibrations" name="Number of Calibrations">
                                            {chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={getStatusColor(entry.status)} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-muted-foreground">
                                    No tool data available
                                </div>
                            )}
                        </div>
                        <div className="mt-4 flex flex-wrap justify-center gap-4">
                            {['active', 'inactive', 'under_maintenance', 'retired'].map(status => (
                                <div key={status} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getStatusColor(status) }} />
                                    <span className="text-xs text-muted-foreground capitalize">
                                        {getStatusLabel(status)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </ShowPageCard>

                    {/* Tool Status Distribution */}
                    <ShowPageCard title="Tool Status Distribution">
                        <div className="h-96">
                            {statusDistribution.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={statusDistribution}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={true}
                                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={80}
                                            dataKey="value"
                                        >
                                            {statusDistribution.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            formatter={(value: number) => [`${value} tools`, 'Count']}
                                            contentStyle={{ 
                                                backgroundColor: '#1f2937',
                                                border: '1px solid #374151',
                                                borderRadius: '4px',
                                                color: '#f3f4f6'
                                            }}
                                        />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-muted-foreground">
                                    No status data available
                                </div>
                            )}
                        </div>
                    </ShowPageCard>
                </div>

                {/* Tool Details Table */}
                <ShowPageCard title="Tool Details">
                    {tools.length > 0 ? (
                        <div className="overflow-x-auto">
                            <div className="space-y-2">
                                {tools.map((tool) => (
                                    <div 
                                        key={tool.id} 
                                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors dark:border-gray-700"
                                    >
                                        <div className="mb-3 sm:mb-0">
                                            <Link 
                                                href={`/tools/${tool.id}`} 
                                                className="font-medium hover:underline dark:text-gray-100 text-lg"
                                            >
                                                {tool.name}
                                            </Link>
                                            <div className="flex flex-wrap items-center gap-2 mt-1">
                                                <p className="text-sm text-muted-foreground dark:text-gray-400 capitalize">
                                                    {tool.type.replace('_', ' ')}
                                                </p>
                                                {tool.manufacturer && (
                                                    <>
                                                        <span className="text-xs text-muted-foreground">•</span>
                                                        <p className="text-sm text-muted-foreground dark:text-gray-400">
                                                            {tool.manufacturer} {tool.model}
                                                        </p>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className="flex flex-wrap items-center gap-4">
                                            <div className="text-right">
                                                <p className="text-sm text-muted-foreground dark:text-gray-400">
                                                    Calibrations
                                                </p>
                                                <p className="text-xl font-bold dark:text-gray-100">
                                                    {tool.total_calibrations}
                                                </p>
                                            </div>
                                            
                                            <div className="text-right">
                                                <p className="text-sm text-muted-foreground dark:text-gray-400">
                                                    Last Calibration
                                                </p>
                                                <p className="text-sm dark:text-gray-300">
                                                    {tool.last_calibration 
                                                        ? new Date(tool.last_calibration).toLocaleDateString()
                                                        : 'Never'}
                                                </p>
                                            </div>
                                            
                                            <div className="text-right">
                                                <p className="text-sm text-muted-foreground dark:text-gray-400">
                                                    Status
                                                </p>
                                                <div className="flex items-center gap-1">
                                                    <div 
                                                        className="w-2 h-2 rounded-full" 
                                                        style={{ backgroundColor: getStatusColor(tool.status) }}
                                                    />
                                                    <span className="text-sm capitalize dark:text-gray-300">
                                                        {getStatusLabel(tool.status)}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            {tool.days_until_due !== null && (
                                                <div className="text-right">
                                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                                        Days Until Due
                                                    </p>
                                                    <p className={`text-sm font-medium ${
                                                        tool.days_until_due < 0 ? 'text-red-600 dark:text-red-400' :
                                                        tool.days_until_due <= 7 ? 'text-yellow-600 dark:text-yellow-400' :
                                                        'text-green-600 dark:text-green-400'
                                                    }`}>
                                                        {tool.days_until_due < 0 ? 'Overdue' : tool.days_until_due}
                                                    </p>
                                                </div>
                                            )}
                                            
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href={`/tools/${tool.id}`}>
                                                    View Details
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <Wrench className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium mb-2 dark:text-gray-200">No tools found</h3>
                            <p className="text-muted-foreground dark:text-gray-400">
                                No tools are available in the system.
                            </p>
                        </div>
                    )}
                </ShowPageCard>
            </ShowPageLayout>
        </AppLayout>
    );
}