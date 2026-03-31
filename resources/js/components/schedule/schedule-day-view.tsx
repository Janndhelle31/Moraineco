// components/schedule/schedule-day-view.tsx
import { ScheduleJob } from './schedule-config';
import { cn } from '@/lib/utils';

interface ScheduleDayViewProps {
    jobs: ScheduleJob[];
    onJobClick: (id: number) => void;
    getStatusBadge: (status: string) => React.ReactNode;
}

export function ScheduleDayView({ jobs, onJobClick, getStatusBadge }: ScheduleDayViewProps) {
    const hours = Array.from({ length: 10 }, (_, i) => i + 8); // 8 AM to 5 PM

    return (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {hours.map((hour) => {
                const hourJobs = jobs.filter(j => new Date(j.start_time).getHours() === hour);
                return (
                    <div key={hour} className="flex min-h-[80px] hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <div className="w-20 p-4 text-sm text-gray-500 dark:text-gray-400 border-r border-gray-200 dark:border-gray-700">
                            {hour}:00
                        </div>
                        <div className="flex-1 p-2 space-y-2">
                            {hourJobs.map(job => (
                                <div 
                                    key={job.id} 
                                    onClick={() => onJobClick(job.id)} 
                                    className="bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 border-l-4 border-gray-900 dark:border-gray-100 p-3 rounded cursor-pointer transition-all hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between flex-wrap gap-2">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <p className="font-bold text-gray-900 dark:text-gray-100">
                                                    {job.job_number}
                                                </p>
                                                {getStatusBadge(job.status)}
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {job.customer.name} • {job.vehicle.make} {job.vehicle.model}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                                Technician: {job.technician.name}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}