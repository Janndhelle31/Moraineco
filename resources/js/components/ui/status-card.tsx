import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

export interface StatusColorConfig {
    bgColor: string;
    textColor: string;
    iconColor: string;
    borderColor: string;
}

interface StatusCardProps {
    label: string;
    count: number;
    icon: LucideIcon;
    colorConfig: StatusColorConfig;
    isActive?: boolean;
    onClick?: () => void;
}

export function StatusCard({ label, count, icon: Icon, colorConfig, isActive, onClick }: StatusCardProps) {
    return (
        <Card 
            className={`flex-shrink-0 w-40 sm:w-auto cursor-pointer transition-all hover:scale-[1.02] dark:bg-gray-800 dark:border-gray-700 ${
                isActive 
                    ? `ring-2 ring-offset-2 dark:ring-offset-gray-900 ${colorConfig.borderColor.replace('border', 'ring')}` 
                    : ''
            }`}
            onClick={onClick}
        >
            <CardContent className={`p-3 sm:p-4 ${colorConfig.bgColor} rounded-lg dark:bg-opacity-20`}>
                <div className="flex items-center justify-between">
                    <div>
                        <p className={`text-xs sm:text-sm font-medium ${colorConfig.textColor}`}>
                            {label}
                        </p>
                        <p className={`text-lg sm:text-2xl font-bold ${colorConfig.textColor}`}>
                            {count}
                        </p>
                    </div>
                    <div className={`p-2 rounded-full ${colorConfig.bgColor} dark:bg-opacity-20 bg-opacity-50`}>
                        <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${colorConfig.iconColor}`} />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}