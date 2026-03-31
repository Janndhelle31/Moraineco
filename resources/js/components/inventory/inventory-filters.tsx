import { INVENTORY_STATUS_CONFIG } from './inventory-status-config';

export const getInventoryFilterOptions = (
    categories: Array<{ value: string; label: string }> = [],
    locations: Array<{ value: string; label: string }> = []
) => [
    {
        key: 'category',
        label: 'Category',
        type: 'select' as const,
        options: categories.length > 0 ? categories : [
            { value: 'engine', label: 'Engine' },
            { value: 'transmission', label: 'Transmission' },
            { value: 'brakes', label: 'Brakes' },
            { value: 'suspension', label: 'Suspension' },
            { value: 'electrical', label: 'Electrical' },
            { value: 'body', label: 'Body' },
            { value: 'interior', label: 'Interior' },
        ],
    },
    {
        key: 'stock_status',
        label: 'Stock Status',
        type: 'select' as const,
        options: Object.entries(INVENTORY_STATUS_CONFIG).map(([value, config]) => ({
            value,
            label: config.label,
        })),
    },
    {
        key: 'location',
        label: 'Location',
        type: 'select' as const,
        options: locations.length > 0 ? locations : [
            { value: 'warehouse_a', label: 'Warehouse A' },
            { value: 'warehouse_b', label: 'Warehouse B' },
            { value: 'shop_floor', label: 'Shop Floor' },
            { value: 'storage', label: 'Storage' },
        ],
    },
];