// components/layouts/PageHeader.tsx
import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backUrl?: string;
    actions?: ReactNode;
    className?: string;
}

export default function PageHeader({ 
    title, 
    subtitle, 
    backUrl, 
    actions,
    className = '' 
}: PageHeaderProps) {
    return (
        <div className={`flex items-center justify-between ${className}`}>
            <div className="flex items-center space-x-4">
                {backUrl && (
                    <Button 
                        variant="outline" 
                        size="icon" 
                        asChild 
                        className="
                            border-gray-200 
                            dark:border-gray-800 
                            bg-white 
                            dark:bg-gray-900 
                            text-gray-600 
                            dark:text-gray-400 
                            hover:bg-gray-100 
                            dark:hover:bg-gray-800 
                            hover:text-gray-900 
                            dark:hover:text-gray-100 
                            rounded-lg
                            transition-all
                            duration-200
                            hover:scale-105
                        "
                    >
                        <Link href={backUrl}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                )}
                <div>
                    <h2 className="
                        text-3xl 
                        font-bold 
                        tracking-tight 
                        bg-gradient-to-r 
                        from-gray-900 
                        to-gray-600 
                        dark:from-white 
                        dark:to-gray-400 
                        bg-clip-text 
                        text-transparent
                    ">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="
                            text-gray-500 
                            dark:text-gray-500 
                            text-sm 
                            italic 
                            font-mono
                            mt-1
                        ">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
            {actions && (
                <div className="flex items-center gap-3">
                    {actions}
                </div>
            )}
        </div>
    );
}