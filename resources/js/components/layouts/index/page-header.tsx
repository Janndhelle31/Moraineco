import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: ReactNode;
    createButton?: {
        href: string;
        label: string;
        mobileLabel?: string;
        icon?: ReactNode;
    };
}

export function PageHeader({ title, description, actions, createButton }: PageHeaderProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                    {title}
                </h1>
                {description && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {description}
                    </p>
                )}
            </div>
            <div className="flex items-center gap-2">
                {actions}
                {createButton && (
                    <Button asChild className="w-full sm:w-auto bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
                        <Link href={createButton.href}>
                            {createButton.icon || <Plus className="mr-2 h-4 w-4" />}
                            <span className="hidden sm:inline">{createButton.label}</span>
                            <span className="sm:hidden">{createButton.mobileLabel || createButton.label}</span>
                        </Link>
                    </Button>
                )}
            </div>
        </div>
    );
}