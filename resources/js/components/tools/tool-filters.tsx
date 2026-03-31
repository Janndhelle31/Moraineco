import { TOOL_STATUS_CONFIG } from './tool-status-config';

export const getToolFilterOptions = () => [
    {
        key: 'status',
        label: 'Status',
        type: 'select' as const,
        options: Object.entries(TOOL_STATUS_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'type',
        label: 'Type',
        type: 'select' as const,
        options: [
            { value: 'measuring', label: 'Measuring' },
            { value: 'testing', label: 'Testing' },
            { value: 'calibration', label: 'Calibration' },
            { value: 'reference', label: 'Reference' },
            { value: 'other', label: 'Other' },
        ],
    },
    {
        key: 'location',
        label: 'Location',
        type: 'select' as const,
        options: [
            { value: 'lab_a', label: 'Lab A' },
            { value: 'lab_b', label: 'Lab B' },
            { value: 'workshop', label: 'Workshop' },
            { value: 'storage', label: 'Storage' },
            { value: 'field', label: 'Field' },
        ],
    },
];