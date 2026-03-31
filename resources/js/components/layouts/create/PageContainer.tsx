// components/layouts/PageContainer.tsx
import { ReactNode } from 'react';

interface PageContainerProps {
    children: ReactNode;
    className?: string;
}

export default function PageContainer({ children, className = '' }: PageContainerProps) {
    return (
        <div className={`
            flex-1 
            space-y-6 
            p-4 
            pt-6 
            md:p-8 
            text-gray-900 
            dark:text-gray-100 
            min-h-screen
            bg-gradient-to-br 
            from-gray-50/50 
            via-white 
            to-gray-50/30
            dark:from-gray-950 
            dark:via-gray-900 
            dark:to-gray-950
            ${className}
        `}>
            <div className="w-full max-w-7xl mx-auto space-y-6">
                {children}
            </div>
        </div>
    );
}