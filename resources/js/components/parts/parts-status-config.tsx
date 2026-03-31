// components/parts/parts-status-config.tsx
import { CheckCircle2, AlertTriangle, XCircle, Package, Archive } from 'lucide-react';
import { StatusConfig } from '@/components/layouts/index/status-grid';

export const STATUS_CONFIG: Record<string, StatusConfig> = {
    in_stock: {
        label: 'In Stock',
        badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/50',
        dot: 'bg-emerald-500 dark:bg-emerald-400',
        icon: CheckCircle2,
        iconColor: 'text-emerald-500 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        textColor: 'text-emerald-700 dark:text-emerald-400',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    low_stock: {
        label: 'Low Stock',
        badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        icon: AlertTriangle,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
    out_of_stock: {
        label: 'Out of Stock',
        badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        icon: XCircle,
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
    overstock: {
        label: 'Overstock',
        badge: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        icon: Package,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    discontinued: {
        label: 'Discontinued',
        badge: 'bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50',
        dot: 'bg-slate-500 dark:bg-slate-400',
        icon: Archive,
        iconColor: 'text-slate-500 dark:text-slate-400',
        bgColor: 'bg-slate-50 dark:bg-slate-900/30',
        textColor: 'text-slate-700 dark:text-slate-400',
        borderColor: 'border-slate-200 dark:border-slate-700',
    },
};

export type PartStatus = keyof typeof STATUS_CONFIG;