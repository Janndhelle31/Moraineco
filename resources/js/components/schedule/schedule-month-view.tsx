// components/schedule/schedule-month-view.tsx
import { cn } from '@/lib/utils';
import { ScheduleJob } from './schedule-config';

interface ScheduleMonthViewProps {
    jobs: ScheduleJob[];
    selectedDate: Date;
    onJobClick: (id: number) => void;
}

export function ScheduleMonthView({ jobs, selectedDate, onJobClick }: ScheduleMonthViewProps) {
    const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    const startDay = startOfMonth.getDay();
    const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
    const totalCells = 42; // 6 rows * 7 days

    return (
        <div className="grid grid-cols-7 border-t border-l border-gray-200 dark:border-gray-700">
            {Array.from({ length: totalCells }, (_, i) => {
                const dayNumber = i - startDay + 1;
                const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), dayNumber);
                const isCurrentMonth = dayNumber >= 1 && dayNumber <= daysInMonth;
                const isToday = isCurrentMonth && date.toDateString() === new Date().toDateString();
                const dayJobs = jobs.filter(j => new Date(j.start_time).toDateString() === date.toDateString());
                
                return (
                    <div 
                        key={i} 
                        className={cn(
                            "border-r border-b border-gray-200 dark:border-gray-700 p-2 min-h-[100px] transition-colors",
                            !isCurrentMonth && "bg-gray-50 dark:bg-gray-800/50 text-gray-400 dark:text-gray-600",
                            isToday && "bg-gray-50 dark:bg-gray-700/30"
                        )}
                    >
                        <div className={cn(
                            "text-right text-xs mb-2 font-medium",
                            isCurrentMonth ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-600",
                            isToday && "font-bold text-gray-900 dark:text-gray-100"
                        )}>
                            {dayNumber}
                        </div>
                        <div className="space-y-1">
                            {dayJobs.slice(0, 3).map(job => (
                                <div 
                                    key={job.id} 
                                    onClick={() => onJobClick(job.id)} 
                                    className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 p-1 rounded text-[10px] cursor-pointer truncate border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 transition-colors"
                                    title={`${job.job_number} - ${job.customer.name}`}
                                >
                                    {job.job_number}
                                </div>
                            ))}
                            {dayJobs.length > 3 && (
                                <div className="text-[10px] text-gray-500 dark:text-gray-400 text-center">
                                    +{dayJobs.length - 3} more
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}