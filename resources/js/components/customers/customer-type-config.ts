import { StatusConfig } from '@/components/layouts/index/status-grid';
import { User, Building2, Users } from 'lucide-react';

export const CUSTOMER_TYPE_CONFIG: Record<string, StatusConfig> = {
    individual: {
        label: 'Individual',
        badge: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        icon: User,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    business: {
        label: 'Business',
        badge: 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/50',
        dot: 'bg-purple-500 dark:bg-purple-400',
        icon: Building2,
        iconColor: 'text-purple-500 dark:text-purple-400',
        bgColor: 'bg-purple-50 dark:bg-purple-950/30',
        textColor: 'text-purple-700 dark:text-purple-400',
        borderColor: 'border-purple-200 dark:border-purple-800',
    },
    vip: {
        label: 'VIP',
        badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        icon: Users,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
};

export type CustomerType = keyof typeof CUSTOMER_TYPE_CONFIG;