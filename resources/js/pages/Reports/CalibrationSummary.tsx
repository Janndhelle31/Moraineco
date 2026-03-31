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
    Legend, 
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line
} from 'recharts';
import { Download, Calendar, TrendingUp, CheckCircle, XCircle, Activity } from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard
} from '@/components/layouts/show';

interface CalibrationSummaryProps extends PageProps {
    summary: {
        total_jobs: number;
        completed: number;
        failed: number;
        in_progress: number;
        within_tolerance: number;
        out_of_tolerance: number;
        by_tool_type: Record<string, number>;
        daily: Record<string, number>;
        monthly?: Record<string, number>;
        pass_rate?: number;
    };
    date_range: {
        start: string;
        end: string;
    };
}

export default function CalibrationSummary({ summary, date_range }: CalibrationSummaryProps) {
    const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];

    const statusData = [
        { name: 'Completed', value: summary.completed, color: '#10b981' },
        { name: 'In Progress', value: summary.in_progress, color: '#f59e0b' },
        { name: 'Failed', value: summary.failed, color: '#ef4444' },
    ].filter(item => item.value > 0);

    const toleranceData = [
        { name: 'Within Tolerance', value: summary.within_tolerance, color: '#10b981' },
        { name: 'Out of Tolerance', value: summary.out_of_tolerance, color: '#ef4444' },
    ].filter(item => item.value > 0);

    const dailyData = Object.entries(summary.daily).map(([date, count]) => ({
        date: new Date(date).toLocaleDateString(),
        count
    }));

    const handleExportPDF = () => {
        router.get('/reports/calibration-summary/export', {
            start: date_range.start,
            end: date_range.end
        });
    };

    const handleChangeDates = () => {
        router.visit('/reports/calibration-summary/filter');
    };

    // Calculate pass rate
    const totalCompleted = summary.completed;
    const passRate = totalCompleted > 0 
        ? ((summary.within_tolerance / totalCompleted) * 100).toFixed(1)
        : 0;

    // Calculate tool type percentages
    const toolTypeData = Object.entries(summary.by_tool_type).map(([type, count]) => ({
        name: type.replace('_', ' '),
        count,
        percentage: summary.total_jobs > 0 ? ((count / summary.total_jobs) * 100).toFixed(1) : 0
    }));

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-gray-800 p-3 border rounded-lg shadow-lg dark:border-gray-700">
                    <p className="font-medium dark:text-gray-200">{label}</p>
                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                        Calibrations: <span className="font-bold text-blue-600 dark:text-blue-400">{payload[0].value}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <AppLayout>
            <Head title="Calibration Summary Report" />

            <ShowPageLayout
                title="Calibration Summary Report"
                subtitle={`${new Date(date_range.start).toLocaleDateString()} - ${new Date(date_range.end).toLocaleDateString()}`}
                backUrl="/reports"
                actions={[
                    {
                        label: "Change Dates",
                        onClick: handleChangeDates,
                        icon: <Calendar className="h-4 w-4" />,
                        variant: "outline"
                    },
                    {
                        label: "Export PDF",
                        onClick: handleExportPDF,
                        icon: <Download className="h-4 w-4" />
                    }
                ]}
            >
                {/* Summary Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <ShowPageCard title="Total Jobs">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold dark:text-gray-100">{summary.total_jobs}</div>
                            <Activity className="h-8 w-8 text-blue-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Total calibration jobs
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Completed">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{summary.completed}</div>
                            <CheckCircle className="h-8 w-8 text-green-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Successfully completed
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Pass Rate">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{passRate}%</div>
                            <TrendingUp className="h-8 w-8 text-green-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Within tolerance
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Out of Tolerance">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold text-red-600 dark:text-red-400">{summary.out_of_tolerance}</div>
                            <XCircle className="h-8 w-8 text-red-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Failed calibration
                        </p>
                    </ShowPageCard>
                </div>

                {/* Charts Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Job Status Distribution */}
                    <ShowPageCard title="Job Status Distribution">
                        <div className="h-80">
                            {statusData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={statusData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={true}
                                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={80}
                                            dataKey="value"
                                        >
                                            {statusData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            formatter={(value: number) => [`${value} jobs`, 'Count']}
                                            contentStyle={{ 
                                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px'
                                            }}
                                        />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-muted-foreground">
                                    No data available
                                </div>
                            )}
                        </div>
                    </ShowPageCard>

                    {/* Tolerance Results */}
                    <ShowPageCard title="Tolerance Results">
                        <div className="h-80">
                            {toleranceData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={toleranceData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={true}
                                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={80}
                                            dataKey="value"
                                        >
                                            {toleranceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            formatter={(value: number) => [`${value} jobs`, 'Count']}
                                            contentStyle={{ 
                                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                                border: '1px solid #ccc',
                                                borderRadius: '4px'
                                            }}
                                        />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-muted-foreground">
                                    No data available
                                </div>
                            )}
                        </div>
                    </ShowPageCard>
                </div>

                {/* Daily Trend Chart */}
                <ShowPageCard title="Daily Calibration Trend">
                    <div className="h-80">
                        {dailyData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={dailyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                    <XAxis 
                                        dataKey="date" 
                                        tick={{ fill: '#9ca3af' }}
                                        angle={-45}
                                        textAnchor="end"
                                        height={60}
                                    />
                                    <YAxis tick={{ fill: '#9ca3af' }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Bar 
                                        dataKey="count" 
                                        fill="#3b82f6" 
                                        name="Calibrations"
                                        radius={[4, 4, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                                No daily data available
                            </div>
                        )}
                    </div>
                </ShowPageCard>

                {/* Tool Type Breakdown */}
                <ShowPageCard title="Breakdown by Tool Type">
                    {toolTypeData.length > 0 ? (
                        <div className="space-y-3">
                            {toolTypeData.map(({ name, count, percentage }) => (
                                <div key={name} className="space-y-1">
                                    <div className="flex items-center justify-between">
                                        <span className="capitalize text-sm font-medium dark:text-gray-300">
                                            {name}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold dark:text-gray-100">{count}</span>
                                            <span className="text-xs text-muted-foreground dark:text-gray-400">
                                                ({percentage}%)
                                            </span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div 
                                            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground dark:text-gray-400 text-center py-8">
                            No tool type data available
                        </p>
                    )}
                </ShowPageCard>

                {/* Optional: Monthly Trend */}
                {summary.monthly && Object.keys(summary.monthly).length > 0 && (
                    <ShowPageCard title="Monthly Trend">
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={Object.entries(summary.monthly).map(([month, count]) => ({
                                    month,
                                    count
                                }))}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                    <XAxis dataKey="month" tick={{ fill: '#9ca3af' }} />
                                    <YAxis tick={{ fill: '#9ca3af' }} />
                                    <Tooltip 
                                        contentStyle={{ 
                                            backgroundColor: '#1f2937',
                                            border: '1px solid #374151',
                                            borderRadius: '4px',
                                            color: '#f3f4f6'
                                        }}
                                    />
                                    <Legend />
                                    <Line 
                                        type="monotone" 
                                        dataKey="count" 
                                        stroke="#10b981" 
                                        name="Calibrations"
                                        strokeWidth={2}
                                        dot={{ fill: '#10b981', strokeWidth: 2 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </ShowPageCard>
                )}
            </ShowPageLayout>
        </AppLayout>
    );
}