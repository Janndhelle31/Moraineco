// components/schedule/schedule-config.ts
import { 
    Clock, 
    Wrench, 
    CheckCircle, 
    AlertCircle,
    Calendar
} from 'lucide-react';
import { StatusConfig } from '@/components/layouts/index/status-grid';

export type JobStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type ScheduleViewMode = 'day' | 'week' | 'month';  // Add this type

export interface ScheduleJob {
    id: number;
    job_number: string;
    title: string;
    start_time: string;
    end_time: string;
    status: JobStatus;
    technician: { id: number; name: string };
    customer: { name: string };
    vehicle: { make: string; model: string; license_plate: string };
    description?: string;
}

export const STATUS_CONFIG: Record<JobStatus, StatusConfig> = {
    pending: {
        label: 'Pending',
        badge: 'bg-yellow-50 dark:bg-yellow-950/50 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800 hover:bg-yellow-100 dark:hover:bg-yellow-900/50',
        dot: 'bg-yellow-500 dark:bg-yellow-400',
        icon: Clock,
        iconColor: 'text-yellow-500 dark:text-yellow-400',
        bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
        textColor: 'text-yellow-700 dark:text-yellow-400',
        borderColor: 'border-yellow-200 dark:border-yellow-800',
    },
    in_progress: {
        label: 'In Progress',
        badge: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        icon: Wrench,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    completed: {
        label: 'Completed',
        badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50',
        dot: 'bg-emerald-500 dark:bg-emerald-400',
        icon: CheckCircle,
        iconColor: 'text-emerald-500 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        textColor: 'text-emerald-700 dark:text-emerald-400',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    cancelled: {
        label: 'Cancelled',
        badge: 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/50',
        dot: 'bg-red-500 dark:bg-red-400',
        icon: AlertCircle,
        iconColor: 'text-red-500 dark:text-red-400',
        bgColor: 'bg-red-50 dark:bg-red-950/30',
        textColor: 'text-red-700 dark:text-red-400',
        borderColor: 'border-red-200 dark:border-red-800',
    },
};

export const getScheduleFilterOptions = (technicians: Array<{ id: number; name: string }>) => [
    {
        key: 'status',
        label: 'Status',
        type: 'select' as const,
        options: Object.entries(STATUS_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'technician',
        label: 'Technician',
        type: 'select' as const,
        options: [
            { value: 'all', label: 'All Technicians' },
            ...technicians.map(tech => ({
                value: tech.id.toString(),
                label: tech.name,
            })),
        ],
    },
];