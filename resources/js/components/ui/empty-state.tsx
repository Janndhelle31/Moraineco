import { Button } from '@/components/ui/button';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
    showClearFilters?: boolean;
    onClearFilters?: () => void;
    className?: string;
}

export function EmptyState({ 
    icon: Icon, 
    title, 
    description, 
    action, 
    showClearFilters, 
    onClearFilters,
    className
}: EmptyStateProps) {
    return (
        <div className={cn("text-center py-12", className)}>
            <div className="flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                <Icon className="h-12 w-12 mb-3 opacity-20" />
                <p className="text-lg font-medium">{title}</p>
                {description && <p className="text-sm mt-1">{description}</p>}
                {showClearFilters && onClearFilters && (
                    <Button variant="link" onClick={onClearFilters} className="mt-2 text-gray-900 dark:text-gray-100">
                        Clear all filters
                    </Button>
                )}
                {action && (
                    <Button onClick={action.onClick} className="mt-4">
                        {action.label}
                    </Button>
                )}
            </div>
        </div>
    );
}