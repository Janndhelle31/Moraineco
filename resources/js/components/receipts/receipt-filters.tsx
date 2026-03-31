import { RECEIPT_STATUS_CONFIG } from './receipt-status-config';

export const getReceiptFilterOptions = () => [
    {
        key: 'type',
        label: 'Type',
        type: 'select' as const,
        options: [
            { value: 'sale', label: 'Sale' },
            { value: 'service', label: 'Service' },
            { value: 'job', label: 'Job' },
            { value: 'estimate', label: 'Estimate' },
        ],
    },
    {
        key: 'status',
        label: 'Status',
        type: 'select' as const,
        options: Object.entries(RECEIPT_STATUS_CONFIG).map(([value, config]) => ({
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