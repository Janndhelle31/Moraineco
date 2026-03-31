import { CheckCircle2, Clock, XCircle, AlertCircle, Ban, DollarSign, Package, Percent, ShoppingCart, Users } from 'lucide-react';
import { StatusConfig } from '@/components/layouts/index/status-grid';

export type ValidityStatus = 'active' | 'upcoming' | 'expired' | 'used_up' | 'inactive';

export const VALIDITY_CONFIG: Record<ValidityStatus, StatusConfig> = {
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
    upcoming: {
        label: 'Upcoming',
        badge: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50',
        dot: 'bg-blue-500 dark:bg-blue-400',
        icon: Clock,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        textColor: 'text-blue-700 dark:text-blue-400',
        borderColor: 'border-blue-200 dark:border-blue-800',
    },
    expired: {
        label: 'Expired',
        badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50',
        dot: 'bg-rose-500 dark:bg-rose-400',
        icon: XCircle,
        iconColor: 'text-rose-500 dark:text-rose-400',
        bgColor: 'bg-rose-50 dark:bg-rose-950/30',
        textColor: 'text-rose-700 dark:text-rose-400',
        borderColor: 'border-rose-200 dark:border-rose-800',
    },
    used_up: {
        label: 'Used Up',
        badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50',
        dot: 'bg-amber-500 dark:bg-amber-400',
        icon: Ban,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        textColor: 'text-amber-700 dark:text-amber-400',
        borderColor: 'border-amber-200 dark:border-amber-800',
    },
    inactive: {
        label: 'Inactive',
        badge: 'bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50',
        dot: 'bg-slate-500 dark:bg-slate-400',
        icon: AlertCircle,
        iconColor: 'text-slate-500 dark:text-slate-400',
        bgColor: 'bg-slate-50 dark:bg-slate-900/30',
        textColor: 'text-slate-700 dark:text-slate-400',
        borderColor: 'border-slate-200 dark:border-slate-700',
    },
};

export const DISCOUNT_TYPE_CONFIG = {
    percentage: {
        label: 'Percentage',
        icon: Percent,
        iconColor: 'text-blue-500 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    },
    fixed: {
        label: 'Fixed Amount',
        icon: DollarSign,
        iconColor: 'text-purple-500 dark:text-purple-400',
        bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    },
    buy_x_get_y: {
        label: 'Buy X Get Y',
        icon: ShoppingCart,
        iconColor: 'text-green-500 dark:text-green-400',
        bgColor: 'bg-green-50 dark:bg-green-950/30',
    },
    free_shipping: {
        label: 'Free Shipping',
        icon: Package,
        iconColor: 'text-amber-500 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    },
} as const;

export const APPLIES_TO_CONFIG = {
    all: { label: 'All Items', icon: Package },
    category: { label: 'Category', icon: Package },
    product: { label: 'Specific Products', icon: Package },
    customer: { label: 'Specific Customers', icon: Users },
    order: { label: 'Order Total', icon: ShoppingCart },
} as const;

export interface DiscountWithExtras {
    id: number;
    name: string;
    code: string;
    type: string;
    value: number;
    applies_to: string;
    valid_from: string;
    valid_until: string | null;
    usage_limit: number | null;
    used_count: number;
    is_active: boolean;
    description?: string;
    minimum_purchase_amount?: number;
    maximum_discount_amount?: number;
    stackable?: boolean;
    created_by?: string;
}

export const getDiscountValidity = (discount: DiscountWithExtras): ValidityStatus => {
    if (!discount.is_active) return 'inactive';
    
    const now = new Date();
    const validFrom = new Date(discount.valid_from);
    const validUntil = discount.valid_until ? new Date(discount.valid_until) : null;

    if (now < validFrom) return 'upcoming';
    if (validUntil && now > validUntil) return 'expired';
    if (discount.usage_limit && discount.used_count >= discount.usage_limit) return 'used_up';
    return 'active';
};

export const getDiscountFilterOptions = () => [
    {
        key: 'type',
        label: 'Discount Type',
        type: 'select' as const,
        options: Object.entries(DISCOUNT_TYPE_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'applies_to',
        label: 'Applies To',
        type: 'select' as const,
        options: Object.entries(APPLIES_TO_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'validity_status',
        label: 'Status',
        type: 'select' as const,
        options: Object.entries(VALIDITY_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
];