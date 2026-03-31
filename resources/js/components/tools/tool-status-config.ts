import { StatusConfig } from '@/components/layouts/index/status-grid';
import { CheckCircle2, XCircle, Wrench, Package, AlertTriangle, Clock } from 'lucide-react';

export const TOOL_STATUS_CONFIG: Record<string, StatusConfig> = {
    active: {
        label: 'Active',
        badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50',
        dot: 'bg-emerald-500 dark:bg-emerald-400',
        icon: CheckCircle2,
        iconColor: 'text-emerald-500 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        textColor: 'text-emerald-700 dark:text-emerald-400',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    inactive: {
        label: 'Inactive',
        badge: 'bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50',
        dot: 'bg-slate-500 dark:bg-slate-400',
        icon: XCircle,
        iconColor: 'text-slate-500 dark:text-slate-400',
        bgColor: 'bg-slate-50 dark:bg-slate-900/30',
        textColor: 'text-slate-700 dark:text-slate-400',
        borderColor: 'border-slate-200 dark:border-slate-700',
    },
    maintenance: {
        label: 'Maintenance',
        badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        icon: Wrench,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
    retired: {
        label: 'Retired',
        badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        icon: Package,
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
    overdue: {
        label: 'Overdue',
        badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        icon: AlertTriangle,
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
    due_soon: {
        label: 'Due Soon',
        badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        icon: Clock,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
};

export type ToolStatus = keyof typeof TOOL_STATUS_CONFIG;