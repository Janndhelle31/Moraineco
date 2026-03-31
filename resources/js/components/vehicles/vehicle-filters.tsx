import { VEHICLE_STATUS_CONFIG } from './vehicle-status-config';

export const getVehicleFilterOptions = () => [
    {
        key: 'status',
        label: 'Status',
        type: 'select' as const,
        options: Object.entries(VEHICLE_STATUS_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'fuel_type',
        label: 'Fuel Type',
        type: 'select' as const,
        options: [
            { value: 'gasoline', label: 'Gasoline' },
            { value: 'diesel', label: 'Diesel' },
            { value: 'electric', label: 'Electric' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'plugin_hybrid', label: 'Plugin Hybrid' },
        ],
    },
    {
        key: 'department',
        label: 'Department',
        type: 'select' as const,
        options: [
            { value: 'fleet', label: 'Fleet' },
            { value: 'sales', label: 'Sales' },
            { value: 'service', label: 'Service' },
            { value: 'management', label: 'Management' },
            { value: 'field_ops', label: 'Field Operations' },
        ],
    },
];