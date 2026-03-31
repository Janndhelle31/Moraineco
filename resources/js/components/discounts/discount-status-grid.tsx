import { StatusGrid } from '@/components/layouts/index/status-grid';
import { VALIDITY_CONFIG, ValidityStatus } from './discount-config';

interface DiscountStatusGridProps {
    counts: {
        active: number;
        upcoming: number;
        expired: number;
        used_up: number;
        inactive: number;
    };
    activeStatus?: string;
    onStatusClick: (status: string) => void;
}

export function DiscountStatusGrid({ counts, activeStatus, onStatusClick }: DiscountStatusGridProps) {
    return (
        <StatusGrid
            statusConfigs={VALIDITY_CONFIG}
            counts={counts}
            activeStatus={activeStatus}
            onStatusClick={onStatusClick}
        />
    );
}