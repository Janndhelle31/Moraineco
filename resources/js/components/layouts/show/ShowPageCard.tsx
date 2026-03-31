// components/layouts/ShowPageCard.tsx
import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export interface ShowPageCardProps {
    title: string;
    children: ReactNode;
    className?: string;
    headerAction?: ReactNode;
    loading?: boolean;
    collapsible?: boolean;
    defaultCollapsed?: boolean;
}

export function ShowPageCard({ 
    title, 
    children, 
    className = '', 
    headerAction,
    loading = false,
    collapsible = false,
    defaultCollapsed = false
}: ShowPageCardProps) {
    const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);

    if (loading) {
        return (
            <Card className={`dark:bg-gray-800 dark:border-gray-700 ${className}`}>
                <CardHeader>
                    <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className={`dark:bg-gray-800 dark:border-gray-700 ${className}`}>
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                    {collapsible && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsCollapsed(!isCollapsed)}
                            className="h-8 w-8 p-0"
                        >
                            {isCollapsed ? '▶' : '▼'}
                        </Button>
                    )}
                    <CardTitle className="text-lg dark:text-gray-100">{title}</CardTitle>
                </div>
                {headerAction && <div>{headerAction}</div>}
            </CardHeader>
            {!isCollapsed && (
                <CardContent>{children}</CardContent>
            )}
        </Card>
    );
}

// Add React import at top
import React from 'react';
import { Button } from '@/components/ui/button';
