// components/parts/parts-columns.tsx
import { Part } from '@/types';
import { Link } from '@inertiajs/react';
import { Car, Package, AlertTriangle, DollarSign, MapPin } from 'lucide-react';

export const getColumns = (
    getStockStatus: (part: Part) => any,
    getStatusBadge: (part: Part) => React.ReactNode,
    formatPrice: (price: any) => string,
    truncateText: (text: string | null | undefined, maxLength?: number) => string
) => [
    {
        key: 'part_number',
        header: 'Part #',
        cell: (part: Part) => (
            <Link href={`/parts/${part.id}`} className="hover:underline font-medium font-mono text-gray-900 dark:text-gray-100">
                {truncateText(part.part_number, 15)}
            </Link>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'name',
        header: 'Name',
        cell: (part: Part) => (
            <div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{truncateText(part.name, 25)}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{part.manufacturer}</div>
            </div>
        ),
    },
    {
        key: 'category',
        header: 'Category',
        cell: (part: Part) => (
            <span className="capitalize text-gray-700 dark:text-gray-300">
                {part.category?.replace('_', ' ')}
            </span>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'vehicle',
        header: 'Vehicle',
        cell: (part: Part) => (
            part.vehicle_make && part.vehicle_model ? (
                <div>
                    <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <Car className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                        <span>{truncateText(part.vehicle_make, 10)} {truncateText(part.vehicle_model, 10)}</span>
                    </div>
                    {part.vehicle_year_from && part.vehicle_year_to && (
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            {part.vehicle_year_from}-{part.vehicle_year_to}
                        </div>
                    )}
                </div>
            ) : (
                <span className="text-sm text-gray-500 dark:text-gray-400">Universal</span>
            )
        ),
        className: 'w-[150px]',
    },
    {
        key: 'stock',
        header: 'Stock',
        cell: (part: Part) => {
            const status = getStockStatus(part);
            const isLowStock = status === 'low_stock';
            const isOutOfStock = status === 'out_of_stock';
            
            return (
                <div className="flex items-center space-x-2">
                    <Package className={`h-4 w-4 ${
                        isOutOfStock ? 'text-rose-500 dark:text-rose-400' : 
                        isLowStock ? 'text-amber-500 dark:text-amber-400' : 
                        'text-gray-500 dark:text-gray-400'
                    }`} />
                    <span className={
                        isOutOfStock ? 'text-rose-600 dark:text-rose-400 font-medium' : 
                        isLowStock ? 'text-amber-600 dark:text-amber-400 font-medium' : 
                        'text-gray-700 dark:text-gray-300'
                    }>
                        {part.stock_quantity}
                    </span>
                    {part.stock_quantity <= part.min_stock_level && (
                        <AlertTriangle className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                    )}
                </div>
            );
        },
        className: 'w-[100px]',
    },
    {
        key: 'status',
        header: 'Status',
        cell: (part: Part) => (
            <div className="flex items-center">
                {getStatusBadge(part)}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'price',
        header: 'Price',
        cell: (part: Part) => (
            <div className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-100">
                <DollarSign className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                ${formatPrice(part.price)}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'location',
        header: 'Location',
        cell: (part: Part) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <MapPin className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {part.location || '-'}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
];