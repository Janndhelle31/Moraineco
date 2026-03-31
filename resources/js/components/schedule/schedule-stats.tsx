// components/schedule/schedule-stats.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Wrench, CheckCircle, AlertCircle, Calendar, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScheduleJob } from './schedule-config';

interface ScheduleStatsProps {
    summary?: {
        total_jobs: number;
        pending: number;
        in_progress: number;
        completed_today: number;
        overdue: number;
        completed_this_week: number;
        completion_rate: number;
    };
    jobs: ScheduleJob[];
}

export function ScheduleStats({ summary, jobs }: ScheduleStatsProps) {
    const stats = [
        { 
            title: 'Pending Jobs', 
            value: summary?.pending ?? jobs.filter(j => j.status === 'pending').length, 
            color: 'text-yellow-500 dark:text-yellow-400',
            icon: Clock,
            bgColor: 'bg-yellow-50 dark:bg-yellow-950/30'
        },
        { 
            title: 'In Progress', 
            value: summary?.in_progress ?? jobs.filter(j => j.status === 'in_progress').length, 
            color: 'text-blue-500 dark:text-blue-400',
            icon: Wrench,
            bgColor: 'bg-blue-50 dark:bg-blue-950/30'
        },
        { 
            title: 'Completed Today', 
            value: summary?.completed_today ?? jobs.filter(j => j.status === 'completed' && new Date(j.start_time).toDateString() === new Date().toDateString()).length,
            color: 'text-emerald-500 dark:text-emerald-400',
            icon: CheckCircle,
            bgColor: 'bg-emerald-50 dark:bg-emerald-950/30'
        },
        { 
            title: 'Overdue', 
            value: summary?.overdue ?? jobs.filter(j => j.status !== 'completed' && new Date(j.start_time) < new Date()).length,
            color: 'text-red-500 dark:text-red-400',
            icon: AlertCircle,
            bgColor: 'bg-red-50 dark:bg-red-950/30'
        },
        { 
            title: 'Completion Rate', 
            value: `${summary?.completion_rate ?? Math.round((jobs.filter(j => j.status === 'completed').length / jobs.length) * 100)}%`, 
            color: 'text-purple-500 dark:text-purple-400',
            icon: TrendingUp,
            bgColor: 'bg-purple-50 dark:bg-purple-950/30'
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <Card key={index} className="dark:bg-gray-800 dark:border-gray-700 transition-all hover:scale-[1.02]">
                        <CardHeader className="pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                {stat.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div className={cn("text-2xl font-bold", stat.color)}>
                                    {stat.value}
                                </div>
                                <div className={cn("p-2 rounded-full", stat.bgColor)}>
                                    <Icon className={cn("h-5 w-5", stat.color)} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}