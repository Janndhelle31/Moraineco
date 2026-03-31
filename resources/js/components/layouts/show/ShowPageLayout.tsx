// components/layouts/ShowPageLayout.tsx
import { ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export interface ActionButton {
    label: string;
    href?: string;
    onClick?: () => void;
    icon?: ReactNode;
    variant?: 'default' | 'outline' | 'destructive' | 'secondary' | 'ghost';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    disabled?: boolean;
    loading?: boolean;
}

export interface ShowPageLayoutProps {
    title: string;
    subtitle?: ReactNode;
    backUrl: string;
    backLabel?: string;
    actions?: ActionButton[];
    statusBadge?: ReactNode;
    statusBanners?: ReactNode[];
    headerContent?: ReactNode;
    children: ReactNode;
    className?: string;
    loading?: boolean;
}

export function ShowPageLayout({
    title,
    subtitle,
    backUrl,
    backLabel = 'Back',
    actions = [],
    statusBadge,
    statusBanners = [],
    headerContent,
    children,
    className = '',
    loading = false
}: ShowPageLayoutProps) {
    return (
        <div className={`flex-1 space-y-6 p-4 pt-6 md:p-8 ${className}`}>
            {/* Header Section */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                    <Button 
                        variant="outline" 
                        size="icon" 
                        asChild
                        aria-label={backLabel}
                    >
                        <Link href={backUrl}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    
                    <div className="space-y-1">
                        <div className="flex items-center gap-3 flex-wrap">
                            <h1 className="text-2xl font-bold tracking-tight md:text-3xl dark:text-gray-100">
                                {title}
                            </h1>
                            {statusBadge && (
                                <div>{statusBadge}</div>
                            )}
                        </div>
                        
                        {subtitle && (
                            <div className="text-sm text-muted-foreground dark:text-gray-400">
                                {subtitle}
                            </div>
                        )}
                        
                        {headerContent}
                    </div>
                </div>
                
                {actions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {actions.map((action, index) => (
                            <Button
                                key={index}
                                variant={action.variant || 'default'}
                                size={action.size || 'default'}
                                onClick={action.onClick}
                                disabled={action.disabled || loading}
                                asChild={!!action.href && !action.disabled}
                            >
                                {action.href && !action.disabled ? (
                                    <Link href={action.href}>
                                        {action.icon && <span className="mr-2">{action.icon}</span>}
                                        {action.label}
                                    </Link>
                                ) : (
                                    <>
                                        {action.icon && <span className="mr-2">{action.icon}</span>}
                                        {action.label}
                                    </>
                                )}
                            </Button>
                        ))}
                    </div>
                )}
            </div>

            {/* Status Banners */}
            {statusBanners.length > 0 && (
                <div className="space-y-3">
                    {statusBanners.map((banner, index) => (
                        <div key={index}>{banner}</div>
                    ))}
                </div>
            )}

            {/* Main Content */}
            {loading ? (
                <div className="flex items-center justify-center py-12">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                </div>
            ) : (
                children
            )}
        </div>
    );
}