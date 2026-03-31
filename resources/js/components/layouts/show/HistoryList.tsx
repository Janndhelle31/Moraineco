// components/layouts/HistoryList.tsx
import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { Skeleton } from '@/components/ui/skeleton';

export interface HistoryItem {
    id: string | number;
    icon?: ReactNode;
    title: string;
    subtitle?: ReactNode;
    date?: string;
    metadata?: ReactNode;
    viewUrl?: string;
    status?: 'completed' | 'pending' | 'failed' | 'cancelled' | ReactNode;
    statusColor?: string;
    actions?: Array<{
        label: string;
        onClick: () => void;
        variant?: 'default' | 'outline' | 'ghost' | 'destructive';
    }>;
}

export interface HistoryListProps {
    items: HistoryItem[];
    emptyMessage?: string;
    emptyIcon?: ReactNode;
    loading?: boolean;
    className?: string;
    onLoadMore?: () => void;
    hasMore?: boolean;
}

export function HistoryList({ 
    items, 
    emptyMessage = 'No history available.', 
    emptyIcon,
    loading = false,
    className = '',
    onLoadMore,
    hasMore = false
}: HistoryListProps) {
    if (loading && items.length === 0) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                            <Skeleton className="h-5 w-5 rounded-full" />
                            <div>
                                <Skeleton className="h-4 w-32 mb-2" />
                                <Skeleton className="h-3 w-24" />
                            </div>
                        </div>
                        <Skeleton className="h-8 w-16" />
                    </div>
                ))}
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                {emptyIcon && <div className="mb-4 text-muted-foreground">{emptyIcon}</div>}
                <p className="text-muted-foreground dark:text-gray-400">{emptyMessage}</p>
            </div>
        );
    }

    const getStatusBadge = (status: HistoryItem['status'], statusColor?: string) => {
        if (!status) return null;
        
        if (typeof status === 'string') {
            const colorMap = {
                completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
                pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
                failed: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
                cancelled: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
            };
            
            const colorClass = statusColor || colorMap[status as keyof typeof colorMap] || 'bg-gray-100 text-gray-800';
            
            return (
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colorClass}`}>
                    {status}
                </span>
            );
        }
        
        return status;
    };

    return (
        <div className={`space-y-4 ${className}`}>
            {items.map((item) => (
                <div 
                    key={item.id} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg dark:border-gray-700 dark:bg-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/70 transition-colors"
                >
                    <div className="flex items-start space-x-4">
                        {item.icon && (
                            <div className="flex-shrink-0 mt-1">
                                {item.icon}
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <p className="font-medium dark:text-gray-100 break-words">
                                {item.title}
                            </p>
                            {item.subtitle && (
                                <div className="text-sm text-muted-foreground dark:text-gray-400 mt-0.5">
                                    {item.subtitle}
                                </div>
                            )}
                            {item.metadata && (
                                <div className="text-xs text-muted-foreground dark:text-gray-500 mt-1">
                                    {item.metadata}
                                </div>
                            )}
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-between sm:justify-end gap-3 mt-3 sm:mt-0">
                        <div className="text-right">
                            {item.date && (
                                <p className="text-sm dark:text-gray-300 whitespace-nowrap">
                                    {item.date}
                                </p>
                            )}
                            {getStatusBadge(item.status, item.statusColor)}
                        </div>
                        
                        <div className="flex gap-2">
                            {item.actions?.map((action, idx) => (
                                <Button
                                    key={idx}
                                    variant={action.variant || 'ghost'}
                                    size="sm"
                                    onClick={action.onClick}
                                >
                                    {action.label}
                                </Button>
                            ))}
                            
                            {item.viewUrl && (
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={item.viewUrl}>View</Link>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            
            {onLoadMore && (
                <div className="flex justify-center pt-4">
                    <Button
                        variant="outline"
                        onClick={onLoadMore}
                        disabled={loading}
                    >
                        {loading ? 'Loading...' : hasMore ? 'Load More' : 'No More Items'}
                    </Button>
                </div>
            )}
        </div>
    );
}