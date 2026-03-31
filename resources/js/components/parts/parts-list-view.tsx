// components/parts/parts-list-view.tsx
import { Part } from '@/types';
import { Link } from '@inertiajs/react';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { 
    Package, 
    AlertTriangle, 
    Car, 
    MapPin, 
    DollarSign, 
    Eye, 
    Edit, 
    Copy, 
    RefreshCw, 
    Printer, 
    Trash2,
    MoreVertical
} from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { StatusBadge } from '@/components/ui/status-badge';
import { STATUS_CONFIG } from './parts-status-config';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface PartsListViewProps {
    parts: Part[];
    onView: (partId: number) => void;
    onEdit: (partId: number) => void;
    onDuplicate: (partId: number) => void;
    onReorder: (partId: number) => void;
    onUpdateStock: (partId: number) => void;
    onPrintLabel: (partId: number) => void;
    onDelete: (partId: number) => void;
    getStockStatus: (part: Part) => keyof typeof STATUS_CONFIG;
    getStatusBadge: (part: Part) => React.ReactNode;
    formatPrice: (price: any) => string;
    truncateText: (text: string | null | undefined, maxLength?: number) => string;
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function PartsListView({
    parts,
    onView,
    onEdit,
    onDuplicate,
    onReorder,
    onUpdateStock,
    onPrintLabel,
    onDelete,
    getStockStatus,
    getStatusBadge,
    formatPrice,
    truncateText,
    activeFiltersCount,
    onClearFilters,
}: PartsListViewProps) {
    if (parts.length === 0) {
        return (
            <EmptyState
                icon={Package}
                title="No parts found"
                description={activeFiltersCount > 0 
                    ? 'Try clearing your filters' 
                    : 'Add your first part to get started'}
                showClearFilters={activeFiltersCount > 0}
                onClearFilters={onClearFilters}
            />
        );
    }

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="dark:text-gray-300">Part #</TableHead>
                        <TableHead className="dark:text-gray-300">Name</TableHead>
                        <TableHead className="dark:text-gray-300 hidden md:table-cell">Category</TableHead>
                        <TableHead className="dark:text-gray-300">Vehicle</TableHead>
                        <TableHead className="dark:text-gray-300">Stock</TableHead>
                        <TableHead className="dark:text-gray-300">Status</TableHead>
                        <TableHead className="dark:text-gray-300 hidden lg:table-cell">Price</TableHead>
                        <TableHead className="dark:text-gray-300 hidden xl:table-cell">Location</TableHead>
                        <TableHead className="text-center dark:text-gray-300 w-[80px]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {parts.map((part) => {
                        const status = getStockStatus(part);
                        const isLowStock = status === 'low_stock';
                        const isOutOfStock = status === 'out_of_stock';
                        
                        return (
                            <TableRow key={part.id} className="hover:bg-muted/50 dark:hover:bg-gray-800/50">
                                <TableCell className="font-mono font-medium dark:text-gray-200">
                                    <Link href={`/parts/${part.id}`} className="hover:underline">
                                        {truncateText(part.part_number, 15)}
                                    </Link>
                                </TableCell>
                                <TableCell>
                                    <div>
                                        <div className="font-medium dark:text-gray-200">
                                            {truncateText(part.name, 25)}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                            {part.manufacturer}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
                                    <span className="capitalize text-gray-700 dark:text-gray-300">
                                        {part.category?.replace('_', ' ')}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    {part.vehicle_make && part.vehicle_model ? (
                                        <div>
                                            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                                                <Car className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                                                <span>
                                                    {truncateText(part.vehicle_make, 10)} {truncateText(part.vehicle_model, 10)}
                                                </span>
                                            </div>
                                            {part.vehicle_year_from && part.vehicle_year_to && (
                                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                                    {part.vehicle_year_from}-{part.vehicle_year_to}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <span className="text-sm text-gray-500 dark:text-gray-400">Universal</span>
                                    )}
                                </TableCell>
                                <TableCell>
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
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center">
                                        {getStatusBadge(part)}
                                    </div>
                                </TableCell>
                                <TableCell className="hidden lg:table-cell">
                                    <div className="flex items-center text-sm font-medium text-gray-900 dark:text-gray-100">
                                        <DollarSign className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                                        ${formatPrice(part.price)}
                                    </div>
                                </TableCell>
                                <TableCell className="hidden xl:table-cell">
                                    <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                                        <MapPin className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                                        {part.location || '-'}
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-48">
                                            <DropdownMenuItem onClick={() => onView(part.id)}>
                                                <Eye className="mr-2 h-4 w-4" />
                                                View Details
                                            </DropdownMenuItem>
                                            {status !== 'discontinued' && (
                                                <DropdownMenuItem onClick={() => onEdit(part.id)}>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit Part
                                                </DropdownMenuItem>
                                            )}
                                            <DropdownMenuItem onClick={() => onDuplicate(part.id)}>
                                                <Copy className="mr-2 h-4 w-4" />
                                                Duplicate
                                            </DropdownMenuItem>
                                            {status === 'low_stock' && (
                                                <DropdownMenuItem onClick={() => onReorder(part.id)}>
                                                    <RefreshCw className="mr-2 h-4 w-4" />
                                                    Reorder
                                                </DropdownMenuItem>
                                            )}
                                            <DropdownMenuItem onClick={() => onUpdateStock(part.id)}>
                                                <Package className="mr-2 h-4 w-4" />
                                                Update Stock
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => onPrintLabel(part.id)}>
                                                <Printer className="mr-2 h-4 w-4" />
                                                Print Label
                                            </DropdownMenuItem>
                                            <DropdownMenuItem 
                                                onClick={() => onDelete(part.id)}
                                                className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                                            >
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}