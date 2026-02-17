import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    Cell
} from 'recharts';
import { Download, ArrowLeft } from 'lucide-react';

interface ToolUtilizationProps extends PageProps {
    tools: Array<{
        id: number;
        name: string;
        type: string;
        total_calibrations: number;
        last_calibration: string | null;
        status: string;
        days_until_due: number | null;
    }>;
}

export default function ToolUtilization({ tools }: ToolUtilizationProps) {
    const chartData = tools.map(tool => ({
        name: tool.name,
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

    return (
        <AppLayout>
            <Head title="Tool Utilization Report" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/reports">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <h2 className="text-3xl font-bold tracking-tight">Tool Utilization Report</h2>
                    </div>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Calibrations by Tool</CardTitle>
                        </CardHeader>
                        <CardContent className="h-96">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="calibrations">
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={getStatusColor(entry.status)} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Tool Status Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {Object.entries(
                                    tools.reduce((acc, tool) => {
                                        acc[tool.status] = (acc[tool.status] || 0) + 1;
                                        return acc;
                                    }, {} as Record<string, number>)
                                ).map(([status, count]) => (
                                    <div key={status} className="flex items-center justify-between p-2 border-b">
                                        <span className="capitalize">{status.replace('_', ' ')}</span>
                                        <span className="font-bold">{count}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Tool Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {tools.map((tool) => (
                                <div key={tool.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                                    <div>
                                        <Link href={`/tools/${tool.id}`} className="font-medium hover:underline">
                                            {tool.name}
                                        </Link>
                                        <p className="text-sm text-muted-foreground capitalize">{tool.type.replace('_', ' ')}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm">Total Calibrations: <span className="font-bold">{tool.total_calibrations}</span></p>
                                        <p className="text-xs text-muted-foreground">
                                            Last: {tool.last_calibration ? new Date(tool.last_calibration).toLocaleDateString() : 'Never'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}