import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { Search, MoreVertical, Eye, Edit, Copy, Percent, XCircle, CheckCircle2, Trash2, Calendar } from 'lucide-react';
import { DiscountWithExtras } from './discount-config';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';

interface DiscountListViewProps {
    discounts: DiscountWithExtras[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onToggleActive: (discount: DiscountWithExtras) => void;
    onViewUsage: (id: number) => void;
    getValidityBadge: (discount: DiscountWithExtras) => React.ReactNode;
    getTypeIcon: (type: string) => React.ReactNode;
    getAppliesToIcon: (appliesTo: string) => React.ReactNode;
    truncateText: (text: string | null | undefined, maxLength: number) => string;
    clearFilters: () => void;
    activeFiltersCount: number;
}

export function DiscountListView({
    discounts,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onToggleActive,
    onViewUsage,
    getValidityBadge,
    getTypeIcon,
    getAppliesToIcon,
    truncateText,
    clearFilters,
    activeFiltersCount,
}: DiscountListViewProps) {
    const columns = [
        {
            key: 'name',
            header: 'Discount',
            cell: (discount: DiscountWithExtras) => (
                <div>
                    <Link href={`/discounts/${discount.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                        {truncateText(discount.name, 25)}
                    </Link>
                    {discount.code && (
                        <div className="flex items-center mt-1">
                            <span className="inline-flex px-2 py-0.5 rounded text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                                {discount.code}
                            </span>
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: 'type',
            header: 'Type',
            cell: (discount: DiscountWithExtras) => (
                <div className="flex items-center space-x-2">
                    {getTypeIcon(discount.type)}
                    <span className="capitalize text-sm text-gray-700 dark:text-gray-300">
                        {discount.type.replace('_', ' ')}
                    </span>
                </div>
            ),
            className: 'w-[150px]',
        },
        {
            key: 'value',
            header: 'Value',
            cell: (discount: DiscountWithExtras) => (
                <div className="font-medium text-gray-900 dark:text-gray-100">
                    {discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value}`}
                </div>
            ),
            className: 'w-[100px]',
        },
        {
            key: 'applies_to',
            header: 'Applies To',
            cell: (discount: DiscountWithExtras) => (
                <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                    {getAppliesToIcon(discount.applies_to)}
                    <span className="ml-2 capitalize">{discount.applies_to.replace('_', ' ')}</span>
                </div>
            ),
            className: 'w-[150px]',
        },
        {
            key: 'validity',
            header: 'Valid Period',
            cell: (discount: DiscountWithExtras) => (
                <div className="space-y-1">
                    <div className="flex items-center text-xs text-gray-700 dark:text-gray-300">
                        <Calendar className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                        <span>From: {new Date(discount.valid_from).toLocaleDateString()}</span>
                    </div>
                    {discount.valid_until && (
                        <div className="flex items-center text-xs text-gray-700 dark:text-gray-300">
                            <Calendar className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                            <span>To: {new Date(discount.valid_until).toLocaleDateString()}</span>
                        </div>
                    )}
                </div>
            ),
            className: 'w-[180px]',
            hideOnMobile: true,
        },
        {
            key: 'usage',
            header: 'Usage',
            cell: (discount: DiscountWithExtras) => (
                <div className="space-y-1">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                        Used: <span className="font-medium text-gray-900 dark:text-gray-100">{discount.used_count}</span>
                        {discount.usage_limit && ` / ${discount.usage_limit}`}
                    </div>
                    {discount.usage_limit && (
                        <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-emerald-500 dark:bg-emerald-400 rounded-full"
                                style={{ width: `${(discount.used_count / discount.usage_limit) * 100}%` }}
                            />
                        </div>
                    )}
                </div>
            ),
            className: 'w-[120px]',
        },
        {
            key: 'status',
            header: 'Status',
            cell: (discount: DiscountWithExtras) => (
                <div className="space-y-2">
                    {getValidityBadge(discount)}
                    <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500 dark:text-gray-400">Active</span>
                        <Switch
                            checked={discount.is_active}
                            onCheckedChange={() => onToggleActive(discount)}
                            className="data-[state=checked]:bg-emerald-500 dark:data-[state=checked]:bg-emerald-400"
                        />
                    </div>
                </div>
            ),
            className: 'w-[140px]',
        },
        {
            key: 'actions',
            header: 'Actions',
            cell: (discount: DiscountWithExtras) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => onView(discount.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEdit(discount.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Discount
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onDuplicate(discount.id)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onViewUsage(discount.id)}>
                            <Percent className="mr-2 h-4 w-4" />
                            View Usage
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onToggleActive(discount)}>
                            {discount.is_active ? (
                                <>
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Deactivate
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Activate
                                </>
                            )}
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            onClick={() => onDelete(discount.id)}
                            className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
            className: 'w-[80px] text-center',
        },
    ];

    return (
        <DataTableMobile
            data={discounts}
            columns={columns}
            keyExtractor={(discount) => discount.id}
            onRowClick={(discount) => onView(discount.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No discounts found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Create your first discount to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={clearFilters}
                />
            }
        />
    );
}