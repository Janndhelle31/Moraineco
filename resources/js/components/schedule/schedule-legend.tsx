// components/schedule/schedule-legend.tsx
import { cn } from '@/lib/utils';
import { StatusConfig } from '@/components/layouts/index/status-grid';

interface ScheduleLegendProps {
    statusConfig: Record<string, StatusConfig>;
}

export function ScheduleLegend({ statusConfig }: ScheduleLegendProps) {
    return (
        <div className="flex flex-wrap items-center justify-end gap-4 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest font-semibold">
            {Object.entries(statusConfig).map(([key, config]) => (
                <div key={key} className="flex items-center gap-1.5">
                    <div className={cn("w-2 h-2 rounded-full", {
                        'bg-yellow-500': key === 'pending',
                        'bg-blue-500': key === 'in_progress',
                        'bg-emerald-500': key === 'completed',
                        'bg-red-500': key === 'cancelled',
                    })} />
                    <span>{config.label}</span>
                </div>
            ))}
        </div>
    );
}