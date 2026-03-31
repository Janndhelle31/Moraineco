import { JOB_STATUS_CONFIG } from './job-list-config';

interface JobFiltersProps {
    statusFilter: string;
    dateRange: { from: string; to: string };
    onStatusChange: (value: string) => void;
    onDateChange: (key: 'from' | 'to', value: string) => void;
}

export const getJobFilterOptions = () => [
    {
        key: 'status',
        label: 'Status',
        type: 'select' as const,
        options: Object.entries(JOB_STATUS_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'date_from',
        label: 'From',
        type: 'date' as const,
    },
    {
        key: 'date_to',
        label: 'To',
        type: 'date' as const,
    },
];