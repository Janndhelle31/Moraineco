import { Badge } from '@/components/ui/badge';
import { LucideIcon } from 'lucide-react';

interface StatusBadgeProps {
    status: string;
    config: {
        label: string;
        badge: string;
        dot: string;
        icon?: LucideIcon;
        iconColor?: string;
    };
    variant?: 'badge' | 'pill';
}

export function StatusBadge({ status, config, variant = 'badge' }: StatusBadgeProps) {
    if (variant === 'pill' && config.icon) {
        const Icon = config.icon;
        return (
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.badge}`}>
                <Icon className={`h-3.5 w-3.5 ${config.iconColor}`} />
                {config.label}
            </div>
        );
    }

    return (
        <Badge variant="outline" className={`${config.badge} flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium`}>
            <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
            {config.label}
        </Badge>
    );
}