import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer,
    Area,
    ComposedChart,
    Bar
} from 'recharts';
import { Download, TrendingUp, TrendingDown, Calendar, Activity, CheckCircle } from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard
} from '@/components/layouts/show';

interface TrendsProps extends PageProps {
    trends: Array<{
        month: string;
        calibrations: number;
        completed: number;
        failed?: number;
        pass_rate?: number;
    }>;
    summary?: {
        total_calibrations: number;
        average_per_month: number;
        completion_rate: number;
        best_month: string;
        worst_month: string;
        growth_rate: number;
    };
}

export default function Trends({ trends, summary }: TrendsProps) {
    // Calculate summary data if not provided
    const totalCalibrations = summary?.total_calibrations || trends.reduce((sum, t) => sum + t.calibrations, 0);
    const averagePerMonth = summary?.average_per_month || (totalCalibrations / trends.length).toFixed(0);
    const completionRate = summary?.completion_rate || (
        (trends.reduce((sum, t) => sum + t.completed, 0) / 
         trends.reduce((sum, t) => sum + t.calibrations, 0)) * 100
    ).toFixed(1);
    
    // Find best and worst months
    const bestMonth = summary?.best_month || [...trends].sort((a, b) => b.calibrations - a.calibrations)[0]?.month;
    const worstMonth = summary?.worst_month || [...trends].sort((a, b) => a.calibrations - b.calibrations)[0]?.month;
    
    // Calculate growth trends
    const growthData = trends.slice(1).map((trend, index) => {
        const prev = trends[index];
        const growth = ((trend.calibrations - prev.calibrations) / prev.calibrations * 100);
        return {
            month: trend.month,
            growth: parseFloat(growth.toFixed(1)),
            isPositive: growth >= 0
        };
    });

    const handleExport = () => {
        router.get('/reports/trends/export');
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-gray-800 p-4 border rounded-lg shadow-lg dark:border-gray-700">
                    <p className="font-semibold dark:text-gray-200 mb-2">{label}</p>
                    {payload.map((item: any, index: number) => (
                        <div key={index} className="flex items-center justify-between gap-4 text-sm">
                            <span style={{ color: item.color }}>{item.name}:</span>
                            <span className="font-bold dark:text-gray-300">{item.value}</span>
                        </div>
                    ))}
                    {payload[0]?.payload.pass_rate && (
                        <div className="mt-2 pt-2 border-t dark:border-gray-700">
                            <div className="flex items-center justify-between gap-4 text-sm">
                                <span className="text-muted-foreground">Pass Rate:</span>
                                <span className="font-bold text-green-600 dark:text-green-400">
                                    {payload[0].payload.pass_rate}%
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            );
        }
        return null;
    };

    return (
        <AppLayout>
            <Head title="Monthly Trends Report" />

            <ShowPageLayout
                title="Monthly Trends Report"
                subtitle={`Analyzing ${trends.length} months of calibration data`}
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
                    <ShowPageCard title="Total Calibrations">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold dark:text-gray-100">{totalCalibrations}</div>
                            <Activity className="h-8 w-8 text-blue-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Last {trends.length} months
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Average per Month">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold dark:text-gray-100">{averagePerMonth}</div>
                            <Calendar className="h-8 w-8 text-purple-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Monthly average
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Completion Rate">
                        <div className="flex items-center justify-between">
                            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{completionRate}%</div>
                            <CheckCircle className="h-8 w-8 text-green-500" />
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-2">
                            Successfully completed
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Best Month">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-green-500" />
                                <span className="font-medium dark:text-gray-100">{bestMonth}</span>
                            </div>
                            <p className="text-sm text-muted-foreground dark:text-gray-400">
                                {trends.find(t => t.month === bestMonth)?.calibrations} calibrations
                            </p>
                        </div>
                    </ShowPageCard>
                </div>

                {/* Main Trend Chart */}
                <ShowPageCard title="6-Month Trend Analysis">
                    <div className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={trends}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis 
                                    dataKey="month" 
                                    tick={{ fill: '#9ca3af' }}
                                    padding={{ left: 10, right: 10 }}
                                />
                                <YAxis 
                                    yAxisId="left"
                                    tick={{ fill: '#9ca3af' }}
                                    label={{ 
                                        value: 'Number of Calibrations', 
                                        angle: -90, 
                                        position: 'insideLeft',
                                        style: { fill: '#9ca3af' }
                                    }}
                                />
                                <YAxis 
                                    yAxisId="right"
                                    orientation="right"
                                    tick={{ fill: '#9ca3af' }}
                                    label={{ 
                                        value: 'Pass Rate (%)', 
                                        angle: 90, 
                                        position: 'insideRight',
                                        style: { fill: '#9ca3af' }
                                    }}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Bar 
                                    yAxisId="left"
                                    dataKey="calibrations" 
                                    fill="#3b82f6" 
                                    name="Total Calibrations"
                                    radius={[4, 4, 0, 0]}
                                />
                                <Line 
                                    yAxisId="right"
                                    type="monotone" 
                                    dataKey="completed" 
                                    stroke="#10b981" 
                                    name="Completed"
                                    strokeWidth={2}
                                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                                />
                                {trends[0]?.pass_rate && (
                                    <Line 
                                        yAxisId="right"
                                        type="monotone" 
                                        dataKey="pass_rate" 
                                        stroke="#f59e0b" 
                                        name="Pass Rate (%)"
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                                    />
                                )}
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </ShowPageCard>

                {/* Growth Analysis and Summary Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Month-over-Month Growth */}
                    <ShowPageCard title="Month-over-Month Growth">
                        <div className="space-y-3">
                            {growthData.map((item, index) => (
                                <div key={item.month} className="flex items-center justify-between p-3 border rounded-lg dark:border-gray-700">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium dark:text-gray-200">{item.month}</span>
                                        {item.isPositive ? (
                                            <TrendingUp className="h-4 w-4 text-green-500" />
                                        ) : (
                                            <TrendingDown className="h-4 w-4 text-red-500" />
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <span className={`font-bold ${
                                            item.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                                        }`}>
                                            {item.isPositive ? '+' : ''}{item.growth}%
                                        </span>
                                        <p className="text-xs text-muted-foreground dark:text-gray-400 mt-1">
                                            vs previous month
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {growthData.length === 0 && (
                                <p className="text-muted-foreground dark:text-gray-400 text-center py-8">
                                    Insufficient data for growth analysis
                                </p>
                            )}
                        </div>
                    </ShowPageCard>

                    {/* Performance Summary */}
                    <ShowPageCard title="Performance Summary">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">Highest Month</p>
                                    <p className="text-lg font-bold dark:text-gray-100">{bestMonth}</p>
                                    <p className="text-xs text-muted-foreground dark:text-gray-400">
                                        {trends.find(t => t.month === bestMonth)?.calibrations} calibrations
                                    </p>
                                </div>
                                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">Lowest Month</p>
                                    <p className="text-lg font-bold dark:text-gray-100">{worstMonth}</p>
                                    <p className="text-xs text-muted-foreground dark:text-gray-400">
                                        {trends.find(t => t.month === worstMonth)?.calibrations} calibrations
                                    </p>
                                </div>
                            </div>
                            
                            <div className="pt-4 border-t dark:border-gray-700">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-muted-foreground dark:text-gray-400">Overall Trend</span>
                                    <span className={`text-sm font-medium ${
                                        parseFloat(growthData[growthData.length - 1]?.growth || '0') >= 0 
                                            ? 'text-green-600 dark:text-green-400' 
                                            : 'text-red-600 dark:text-red-400'
                                    }`}>
                                        {growthData[growthData.length - 1]?.growth >= 0 ? 'Improving' : 'Declining'}
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div 
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                        style={{ 
                                            width: `${Math.min(100, Math.max(0, 
                                                (totalCalibrations / (trends.length * 100)) * 100
                                            ))}%` 
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </ShowPageCard>
                </div>

                {/* Detailed Monthly Data Table */}
                <ShowPageCard title="Monthly Breakdown">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b dark:border-gray-700">
                                    <th className="text-left py-3 px-4 font-medium text-muted-foreground dark:text-gray-400">Month</th>
                                    <th className="text-right py-3 px-4 font-medium text-muted-foreground dark:text-gray-400">Total</th>
                                    <th className="text-right py-3 px-4 font-medium text-muted-foreground dark:text-gray-400">Completed</th>
                                    <th className="text-right py-3 px-4 font-medium text-muted-foreground dark:text-gray-400">Failed</th>
                                    <th className="text-right py-3 px-4 font-medium text-muted-foreground dark:text-gray-400">Pass Rate</th>
                                    <th className="text-right py-3 px-4 font-medium text-muted-foreground dark:text-gray-400">Growth</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trends.map((trend, index) => {
                                    const previous = index > 0 ? trends[index - 1] : null;
                                    const growth = previous 
                                        ? ((trend.calibrations - previous.calibrations) / previous.calibrations * 100).toFixed(1)
                                        : null;
                                    const failed = trend.calibrations - trend.completed;
                                    const passRate = trend.calibrations > 0 
                                        ? ((trend.completed / trend.calibrations) * 100).toFixed(1)
                                        : 0;
                                    
                                    return (
                                        <tr key={trend.month} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                            <td className="py-3 px-4 font-medium dark:text-gray-200">{trend.month}</td>
                                            <td className="text-right py-3 px-4 dark:text-gray-300">{trend.calibrations}</td>
                                            <td className="text-right py-3 px-4 text-green-600 dark:text-green-400">{trend.completed}</td>
                                            <td className="text-right py-3 px-4 text-red-600 dark:text-red-400">{failed}</td>
                                            <td className="text-right py-3 px-4">
                                                <span className={`font-medium ${
                                                    parseFloat(passRate) >= 80 ? 'text-green-600 dark:text-green-400' :
                                                    parseFloat(passRate) >= 60 ? 'text-yellow-600 dark:text-yellow-400' :
                                                    'text-red-600 dark:text-red-400'
                                                }`}>
                                                    {passRate}%
                                                </span>
                                            </td>
                                            <td className="text-right py-3 px-4">
                                                {growth && (
                                                    <span className={parseFloat(growth) >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                                                        {parseFloat(growth) >= 0 ? '+' : ''}{growth}%
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </ShowPageCard>
            </ShowPageLayout>
        </AppLayout>
    );
}