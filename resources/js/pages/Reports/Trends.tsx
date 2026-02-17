import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer 
} from 'recharts';
import { Download, ArrowLeft, TrendingUp } from 'lucide-react';

interface TrendsProps extends PageProps {
    trends: Array<{
        month: string;
        calibrations: number;
        completed: number;
    }>;
}

export default function Trends({ trends }: TrendsProps) {
    return (
        <AppLayout>
            <Head title="Monthly Trends Report" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/reports">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <h2 className="text-3xl font-bold tracking-tight">Monthly Trends</h2>
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <TrendingUp className="mr-2 h-5 w-5" />
                            6-Month Trend
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trends}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line 
                                    type="monotone" 
                                    dataKey="calibrations" 
                                    stroke="#3b82f6" 
                                    name="Total Calibrations"
                                    strokeWidth={2}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="completed" 
                                    stroke="#10b981" 
                                    name="Completed"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Month-over-Month Growth</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {trends.slice(1).map((trend, index) => {
                                    const prev = trends[index];
                                    const growth = ((trend.calibrations - prev.calibrations) / prev.calibrations * 100).toFixed(1);
                                    return (
                                        <div key={trend.month} className="flex justify-between p-2 border-b">
                                            <span>{trend.month}</span>
                                            <span className={parseFloat(growth) >= 0 ? 'text-green-600' : 'text-red-600'}>
                                                {growth}% vs previous
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span>Total Calibrations (6 months):</span>
                                    <span className="font-bold">
                                        {trends.reduce((sum, t) => sum + t.calibrations, 0)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Average per Month:</span>
                                    <span className="font-bold">
                                        {(trends.reduce((sum, t) => sum + t.calibrations, 0) / trends.length).toFixed(0)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Completion Rate:</span>
                                    <span className="font-bold">
                                        {((trends.reduce((sum, t) => sum + t.completed, 0) / 
                                           trends.reduce((sum, t) => sum + t.calibrations, 0)) * 100).toFixed(1)}%
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}