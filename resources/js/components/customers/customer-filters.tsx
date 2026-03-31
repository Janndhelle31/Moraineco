import { CUSTOMER_TYPE_CONFIG } from './customer-type-config';

export const getCustomerFilterOptions = (
    cities: Array<{ value: string; label: string }> = []
) => [
    {
        key: 'type',
        label: 'Type',
        type: 'select' as const,
        options: Object.entries(CUSTOMER_TYPE_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'city',
        label: 'City',
        type: 'select' as const,
        options: cities.length > 0 ? cities : [
            { value: 'new_york', label: 'New York' },
            { value: 'los_angeles', label: 'Los Angeles' },
            { value: 'chicago', label: 'Chicago' },
            { value: 'houston', label: 'Houston' },
            { value: 'phoenix', label: 'Phoenix' },
            { value: 'philadelphia', label: 'Philadelphia' },
        ],
    },
    {
        key: 'status',
        label: 'Status',
        type: 'select' as const,
        options: [
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
            { value: 'lead', label: 'Lead' },
        ],
    },
];