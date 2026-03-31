// components/layouts/FormCard.tsx
import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FormCardProps {
    title: string;
    icon?: ReactNode;
    iconColor?: string;
    children: ReactNode;
    className?: string;
    contentClassName?: string;
}

export default function FormCard({ 
    title, 
    icon, 
    iconColor = 'text-blue-600 dark:text-blue-500',
    children, 
    className = '',
    contentClassName = ''
}: FormCardProps) {
    return (
        <Card className={`
            w-full 
            bg-white 
            dark:bg-gray-900 
            border-gray-200 
            dark:border-gray-800 
            shadow-sm 
            dark:shadow-2xl
            hover:shadow-md
            dark:hover:shadow-3xl
            transition-shadow
            duration-200
            ${className}
        `}>
            <CardHeader className="
                border-b 
                border-gray-100 
                dark:border-gray-800/60 
                bg-gray-50/50 
                dark:bg-gray-900/50
                p-4
                md:p-6
            ">
                <div className="flex items-center gap-3">
                    {icon && (
                        <div className={iconColor}>
                            {icon}
                        </div>
                    )}
                    <CardTitle className="
                        text-lg 
                        font-bold 
                        text-gray-900 
                        dark:text-gray-100
                    ">
                        {title}
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className={`p-4 md:p-6 ${contentClassName}`}>
                {children}
            </CardContent>
        </Card>
    );
}