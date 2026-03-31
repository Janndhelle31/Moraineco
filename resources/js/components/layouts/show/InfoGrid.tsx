// components/layouts/InfoGrid.tsx
import { ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export interface InfoItem {
    label: string;
    value: ReactNode;
    className?: string;
    copyable?: boolean;
    format?: 'text' | 'date' | 'currency' | 'number';
}

export interface InfoGridProps {
    items: InfoItem[];
    columns?: 1 | 2 | 3 | 4;
    className?: string;
    loading?: boolean;
    bordered?: boolean;
}

export function InfoGrid({ 
    items, 
    columns = 2, 
    className = '', 
    loading = false,
    bordered = true
}: InfoGridProps) {
    const gridCols = {
        1: 'grid-cols-1',
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-1 md:grid-cols-3',
        4: 'grid-cols-1 md:grid-cols-4'
    };

    const formatValue = (value: ReactNode, format?: InfoItem['format']) => {
        if (!format || typeof value !== 'string') return value;

        switch (format) {
            case 'date':
                return new Date(value).toLocaleDateString();
            case 'currency':
                return new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD'
                }).format(parseFloat(value));
            case 'number':
                return new Intl.NumberFormat().format(parseFloat(value));
            default:
                return value;
        }
    };

    if (loading) {
        return (
            <div className={`grid gap-4 ${gridCols[columns]} ${className}`}>
                {Array.from({ length: items.length || 4 }).map((_, i) => (
                    <div key={i} className="flex justify-between">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <dl className={`grid gap-4 ${gridCols[columns]} ${className}`}>
            {items.map((item, index) => (
                <div 
                    key={index} 
                    className={`flex justify-between items-start gap-4 ${
                        bordered ? 'border-b pb-2 dark:border-gray-700' : ''
                    }`}
                >
                    <dt className="text-sm font-medium text-muted-foreground dark:text-gray-400">
                        {item.label}:
                    </dt>
                    <dd className={`text-sm dark:text-gray-300 text-right break-words ${item.className || ''}`}>
                        {item.copyable ? (
                            <div className="flex items-center gap-1">
                                {formatValue(item.value, item.format)}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 w-6 p-0"
                                    onClick={() => {
                                        const stringValue = String(item.value);
                                        navigator.clipboard.writeText(stringValue);
                                    }}
                                >
                                    📋
                                </Button>
                            </div>
                        ) : (
                            formatValue(item.value, item.format)
                        )}
                    </dd>
                </div>
            ))}
        </dl>
    );
}