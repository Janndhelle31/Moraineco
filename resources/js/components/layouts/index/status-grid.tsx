import { StatusCard, StatusColorConfig } from '@/components/ui/status-card';
import { LucideIcon } from 'lucide-react';

export interface StatusConfig {
    label: string;
    badge: string;
    dot: string;
    icon: LucideIcon;
    iconColor: string;
    bgColor: string;
    textColor: string;
    borderColor: string;
}

interface StatusGridProps {
    statusConfigs: Record<string, StatusConfig>;
    counts: Record<string, number>;
    activeStatus?: string;
    onStatusClick: (status: string) => void;
}

export function StatusGrid({ statusConfigs, counts, activeStatus, onStatusClick }: StatusGridProps) {
    return (
        <div className="overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
            <div className="flex sm:grid gap-3 sm:grid-cols-2 lg:grid-cols-5 min-w-max sm:min-w-0">
                {Object.entries(statusConfigs).map(([status, config]) => (
                    <StatusCard
                        key={status}
                        label={config.label}
                        count={counts[status] || 0}
                        icon={config.icon}
                        colorConfig={{
                            bgColor: config.bgColor,
                            textColor: config.textColor,
                            iconColor: config.iconColor,
                            borderColor: config.borderColor,
                        }}
                        isActive={activeStatus === status}
                        onClick={() => onStatusClick(status)}
                    />
                ))}
            </div>
        </div>
    );
}