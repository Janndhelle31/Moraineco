import { StatusConfig } from '@/components/layouts/index/status-grid';
import { 
    FileText, 
    Clock, 
    CheckCircle2, 
    CreditCard, 
    XCircle, 
    RefreshCw 
} from 'lucide-react';

export const RECEIPT_STATUS_CONFIG: Record<string, StatusConfig> = {
    draft: {
        label: 'Draft',
        badge: 'bg-slate-100 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800/50',
        dot: 'bg-slate-500 dark:bg-slate-400',
        icon: FileText,
        iconColor: 'text-slate-500 dark:text-slate-400',
        bgColor: 'bg-slate-50 dark:bg-slate-900/30',
        textColor: 'text-slate-700 dark:text-slate-400',
        borderColor: 'border-slate-200 dark:border-slate-700',
    },
    pending: {
        label: 'Pending',
        badge: 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-200 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        icon: Clock,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
    completed: {
        label: 'Completed',
        badge: 'bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-200 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        icon: CheckCircle2,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    paid: {
        label: 'Paid',
        badge: 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-200 dark:hover:bg-emerald-900/50',
        dot: 'bg-emerald-500 dark:bg-emerald-400',
        icon: CreditCard,
        iconColor: 'text-emerald-500 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        textColor: 'text-emerald-700 dark:text-emerald-400',
        borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    cancelled: {
        label: 'Cancelled',
        badge: 'bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-200 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        icon: XCircle,
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
    refunded: {
        label: 'Refunded',
        badge: 'bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800 hover:bg-purple-200 dark:hover:bg-purple-900/50',
        dot: 'bg-purple-500 dark:bg-purple-400',
        icon: RefreshCw,
        iconColor: 'text-purple-500 dark:text-purple-400',
        bgColor: 'bg-purple-50 dark:bg-purple-950/30',
        textColor: 'text-purple-700 dark:text-purple-400',
        borderColor: 'border-purple-200 dark:border-purple-800',
    },
};

export type ReceiptStatus = keyof typeof RECEIPT_STATUS_CONFIG;