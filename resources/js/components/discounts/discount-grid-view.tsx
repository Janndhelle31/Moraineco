import { DataCard } from '@/components/pages/data-card';
import { Eye, Edit, Copy, Percent, XCircle, CheckCircle2, Trash2, MoreVertical, Calendar } from 'lucide-react';
import { DISCOUNT_TYPE_CONFIG, APPLIES_TO_CONFIG, DiscountWithExtras } from './discount-config';

interface DiscountGridViewProps {
    discounts: DiscountWithExtras[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onToggleActive: (discount: DiscountWithExtras) => void;
    onViewUsage: (id: number) => void;
    getValidityPill: (discount: DiscountWithExtras) => React.ReactNode;
    truncateText: (text: string | null | undefined, maxLength: number) => string;
}

export function DiscountGridView({
    discounts,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onToggleActive,
    onViewUsage,
    getValidityPill,
    truncateText,
}: DiscountGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {discounts.map((discount) => {
                const TypeIcon = DISCOUNT_TYPE_CONFIG[discount.type as keyof typeof DISCOUNT_TYPE_CONFIG]?.icon;
                const AppliesIcon = APPLIES_TO_CONFIG[discount.applies_to as keyof typeof APPLIES_TO_CONFIG]?.icon;
                
                return (
                    <DataCard
                        key={discount.id}
                        id={discount.id}
                        title={truncateText(discount.name, 30)}
                        subtitle={discount.code || 'No code'}
                        statusBadge={getValidityPill(discount)}
                        metadata={[
                            TypeIcon && {
                                icon: <TypeIcon className="h-3 w-3" />,
                                label: 'Type',
                                value: DISCOUNT_TYPE_CONFIG[discount.type as keyof typeof DISCOUNT_TYPE_CONFIG]?.label || discount.type,
                            },
                            AppliesIcon && {
                                icon: <AppliesIcon className="h-3 w-3" />,
                                label: 'Applies To',
                                value: discount.applies_to.replace('_', ' '),
                            },
                            {
                                icon: <Percent className="h-3 w-3" />,
                                label: 'Value',
                                value: discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value}`,
                            },
                            {
                                icon: <Calendar className="h-3 w-3" />,
                                label: 'Valid Until',
                                value: discount.valid_until 
                                    ? new Date(discount.valid_until).toLocaleDateString()
                                    : 'No expiry',
                            },
                        ].filter(Boolean)}
                        actions={{
                            view: {
                                label: 'View Details',
                                onClick: () => onView(discount.id),
                                icon: <Eye className="h-3 w-3" />
                            },
                            edit: {
                                label: 'Edit',
                                onClick: () => onEdit(discount.id),
                                icon: <Edit className="h-3 w-3" />
                            },
                            more: {
                                label: 'More Actions',
                                icon: <MoreVertical className="h-4 w-4" />,
                                items: [
                                    {
                                        label: 'Duplicate',
                                        onClick: () => onDuplicate(discount.id),
                                        icon: <Copy className="h-4 w-4" />
                                    },
                                    {
                                        label: 'View Usage',
                                        onClick: () => onViewUsage(discount.id),
                                        icon: <Percent className="h-4 w-4" />
                                    },
                                    {
                                        label: discount.is_active ? 'Deactivate' : 'Activate',
                                        onClick: () => onToggleActive(discount),
                                        icon: discount.is_active ? <XCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />
                                    },
                                    {
                                        label: 'Delete',
                                        onClick: () => onDelete(discount.id),
                                        icon: <Trash2 className="h-4 w-4" />,
                                        className: 'text-red-600 dark:text-red-400'
                                    }
                                ]
                            }
                        }}
                        onClick={() => onView(discount.id)}
                        className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
                    />
                );
            })}
        </div>
    );
}