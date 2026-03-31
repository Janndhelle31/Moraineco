// components/schedule/schedule-week-view.tsx
import { cn } from '@/lib/utils';
import { ScheduleJob } from './schedule-config';

interface ScheduleWeekViewProps {
    jobs: ScheduleJob[];
    selectedDate: Date;
    onJobClick: (id: number) => void;
}

export function ScheduleWeekView({ jobs, selectedDate, onJobClick }: ScheduleWeekViewProps) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="grid grid-cols-7 border-t border-l border-gray-200 dark:border-gray-700">
            {days.map((day, index) => {
                const date = new Date(selectedDate);
                date.setDate(selectedDate.getDate() - selectedDate.getDay() + index);
                const isToday = date.toDateString() === new Date().toDateString();
                const dayJobs = jobs.filter(j => new Date(j.start_time).toDateString() === date.toDateString());
                
                return (
                    <div 
                        key={day} 
                        className={cn(
                            "min-h-[200px] border-r border-b border-gray-200 dark:border-gray-700 p-2",
                            isToday && "bg-gray-50 dark:bg-gray-700/30"
                        )}
                    >
                        <div className="text-center mb-4">
                            <div className={cn(
                                "text-sm font-bold mb-1",
                                isToday ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
                            )}>
                                {day}
                            </div>
                            <div className={cn(
                                "text-xs w-6 h-6 flex items-center justify-center mx-auto rounded-full",
                                isToday && "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
                            )}>
                                {date.getDate()}
                            </div>
                        </div>
                        <div className="space-y-1">
                            {dayJobs.map(job => (
                                <div 
                                    key={job.id} 
                                    onClick={() => onJobClick(job.id)} 
                                    className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-2 rounded text-xs cursor-pointer border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 truncate transition-colors"
                                    title={`${job.job_number} - ${job.customer.name}`}
                                >
                                    {job.job_number}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}