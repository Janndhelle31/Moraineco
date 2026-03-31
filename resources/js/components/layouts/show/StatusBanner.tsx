// components/layouts/StatusBanner.tsx
import { ReactNode } from 'react';
import { AlertTriangle, CheckCircle, Info, Wrench, XCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type BannerType = 'info' | 'warning' | 'error' | 'success' | 'maintenance' | 'pending';

export interface StatusBannerProps {
    type: BannerType;
    message: string;
    icon?: ReactNode;
    onDismiss?: () => void;
    actions?: Array<{
        label: string;
        onClick: () => void;
        variant?: 'default' | 'outline' | 'ghost';
    }>;
    className?: string;
}

export function StatusBanner({ 
    type, 
    message, 
    icon, 
    onDismiss, 
    actions = [],
    className = ''
}: StatusBannerProps) {
    const config = {
        info: {
            bgColor: 'bg-blue-50 dark:bg-blue-950/30',
            borderColor: 'border-blue-400 dark:border-blue-500',
            textColor: 'text-blue-700 dark:text-blue-300',
            iconColor: 'text-blue-400 dark:text-blue-400',
            defaultIcon: Info
        },
        warning: {
            bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
            borderColor: 'border-yellow-400 dark:border-yellow-500',
            textColor: 'text-yellow-700 dark:text-yellow-300',
            iconColor: 'text-yellow-400 dark:text-yellow-400',
            defaultIcon: AlertTriangle
        },
        error: {
            bgColor: 'bg-red-50 dark:bg-red-950/30',
            borderColor: 'border-red-400 dark:border-red-500',
            textColor: 'text-red-700 dark:text-red-300',
            iconColor: 'text-red-400 dark:text-red-400',
            defaultIcon: XCircle
        },
        success: {
            bgColor: 'bg-green-50 dark:bg-green-950/30',
            borderColor: 'border-green-400 dark:border-green-500',
            textColor: 'text-green-700 dark:text-green-300',
            iconColor: 'text-green-400 dark:text-green-400',
            defaultIcon: CheckCircle
        },
        maintenance: {
            bgColor: 'bg-orange-50 dark:bg-orange-950/30',
            borderColor: 'border-orange-400 dark:border-orange-500',
            textColor: 'text-orange-700 dark:text-orange-300',
            iconColor: 'text-orange-400 dark:text-orange-400',
            defaultIcon: Wrench
        },
        pending: {
            bgColor: 'bg-purple-50 dark:bg-purple-950/30',
            borderColor: 'border-purple-400 dark:border-purple-500',
            textColor: 'text-purple-700 dark:text-purple-300',
            iconColor: 'text-purple-400 dark:text-purple-400',
            defaultIcon: Clock
        }
    };

    const { bgColor, borderColor, textColor, iconColor, defaultIcon: DefaultIcon } = config[type];
    const IconComponent = icon ? () => <>{icon}</> : DefaultIcon;

    return (
        <div className={`${bgColor} border-l-4 ${borderColor} p-4 rounded-r ${className}`}>
            <div className="flex items-start justify-between">
                <div className="flex flex-1">
                    <IconComponent className={`h-5 w-5 ${iconColor} mt-0.5 flex-shrink-0`} />
                    <p className={`ml-3 text-sm ${textColor} flex-1`}>{message}</p>
                </div>
                
                <div className="flex items-center gap-2 ml-4">
                    {actions.map((action, idx) => (
                        <Button
                            key={idx}
                            variant={action.variant || 'ghost'}
                            size="sm"
                            onClick={action.onClick}
                            className="h-7 px-2 text-xs"
                        >
                            {action.label}
                        </Button>
                    ))}
                    
                    {onDismiss && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onDismiss}
                            className="h-7 w-7 p-0"
                            aria-label="Dismiss"
                        >
                            ×
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}