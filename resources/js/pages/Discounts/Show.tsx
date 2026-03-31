// resources/js/pages/Discounts/Show.tsx
import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Discount } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Edit,
    Trash2,
    Percent,
    DollarSign,
    Users,
    Clock,
    CheckCircle,
    XCircle,
    Tag,
    Info,
    Calendar
} from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner
} from '@/components/layouts/show';

interface DiscountsShowProps extends PageProps {
    discount: Discount;
}

export default function DiscountsShow({ discount }: DiscountsShowProps) {
    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete discount "${discount.name}"?`)) {
            router.delete(`/discounts/${discount.id}`);
        }
    };

    const handleToggleStatus = () => {
        router.post(`/discounts/${discount.id}/toggle-status`);
    };

    const getStatusBadge = () => {
        const { color, label } = discount.status_badge;
        
        const colorClasses = {
            green: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
            yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
            red: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
            orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
            gray: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
        };

        return (
            <Badge className={colorClasses[color as keyof typeof colorClasses]}>
                {label}
            </Badge>
        );
    };

    const getTypeIcon = () => {
        if (discount.type === 'percentage') {
            return <Percent className="h-8 w-8 text-blue-500" />;
        }
        return <DollarSign className="h-8 w-8 text-green-500" />;
    };

    // Prepare status banners
    const statusBanners: React.ReactNode[] = [];
    
    if (discount.is_expired) {
        statusBanners.push(
            <StatusBanner
                key="expired"
                type="error"
                message="This discount has expired and cannot be applied to new orders."
                actions={[
                    {
                        label: 'Extend Validity',
                        onClick: () => {
                            router.visit(`/discounts/${discount.id}/edit`);
                        }
                    }
                ]}
            />
        );
    } else if (!discount.is_active) {
        statusBanners.push(
            <StatusBanner
                key="inactive"
                type="warning"
                message="This discount is currently inactive and cannot be applied to orders."
                actions={[
                    {
                        label: 'Activate',
                        onClick: handleToggleStatus
                    }
                ]}
            />
        );
    } else if (discount.remaining_uses === 0) {
        statusBanners.push(
            <StatusBanner
                key="used-up"
                type="warning"
                message="This discount has reached its usage limit and cannot be used anymore."
            />
        );
    }

    // Prepare discount details
    const discountDetails = [
        { label: "Code", value: discount.code, copyable: true },
        { label: "Name", value: discount.name },
        { label: "Type", value: discount.type_label },
        { label: "Value", value: discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value.toFixed(2)}` },
        ...(discount.min_subtotal ? [{ label: "Minimum Subtotal", value: `$${discount.min_subtotal.toFixed(2)}` }] : []),
        ...(discount.max_discount_amount ? [{ label: "Maximum Discount", value: `$${discount.max_discount_amount.toFixed(2)}` }] : []),
        { label: "Usage", value: discount.usage_limit ? `${discount.used_count} / ${discount.usage_limit}` : 'Unlimited' },
        ...(discount.remaining_uses !== null && discount.remaining_uses > 0 ? [{ label: "Remaining Uses", value: discount.remaining_uses }] : [])
    ];

    // Prepare date information
    const dateInfo = [
        ...(discount.start_date ? [{ label: "Start Date", value: new Date(discount.start_date).toLocaleDateString() }] : []),
        ...(discount.end_date ? [{ label: "End Date", value: new Date(discount.end_date).toLocaleDateString() }] : []),
        { label: "Created", value: new Date(discount.created_at).toLocaleDateString() },
        ...(discount.updated_at !== discount.created_at ? [{ label: "Last Updated", value: new Date(discount.updated_at).toLocaleDateString() }] : [])
    ];

    return (
        <AppLayout>
            <Head title={`Discount - ${discount.name}`} />

            <ShowPageLayout
                title={discount.name}
                subtitle={`Code: ${discount.code}`}
                backUrl="/discounts"
                statusBadge={getStatusBadge()}
                statusBanners={statusBanners}
                actions={[
                    {
                        label: "Edit Discount",
                        href: `/discounts/${discount.id}/edit`,
                        icon: <Edit className="h-4 w-4" />,
                        variant: "outline"
                    },
                    {
                        label: discount.is_active ? "Deactivate" : "Activate",
                        onClick: handleToggleStatus,
                        icon: discount.is_active ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />,
                        variant: discount.is_active ? "destructive" : "default"
                    },
                    {
                        label: "Delete",
                        onClick: handleDelete,
                        icon: <Trash2 className="h-4 w-4" />,
                        variant: "destructive"
                    }
                ]}
            >
                {/* Discount Summary Cards */}
                <div className="grid gap-6 md:grid-cols-4">
                    <ShowPageCard title="Discount Type">
                        <div className="flex items-center space-x-3">
                            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full">
                                {getTypeIcon()}
                            </div>
                            <div>
                                <p className="text-2xl font-bold dark:text-gray-100">
                                    {discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value.toFixed(2)}`}
                                </p>
                                <p className="text-sm text-muted-foreground dark:text-gray-400">
                                    {discount.type === 'percentage' ? 'Percentage Off' : 'Fixed Amount Off'}
                                </p>
                            </div>
                        </div>
                    </ShowPageCard>

                    <ShowPageCard title="Usage Statistics">
                        <div className="space-y-2">
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold dark:text-gray-100">{discount.used_count}</span>
                                {discount.usage_limit && (
                                    <span className="text-sm text-muted-foreground dark:text-gray-400">
                                        / {discount.usage_limit}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-muted-foreground dark:text-gray-400">
                                Times Used
                            </p>
                            {discount.remaining_uses !== null && discount.remaining_uses > 0 && (
                                <div className="mt-2">
                                    <Badge variant="outline" className="text-green-600 dark:text-green-400">
                                        {discount.remaining_uses} use{discount.remaining_uses !== 1 ? 's' : ''} remaining
                                    </Badge>
                                </div>
                            )}
                        </div>
                    </ShowPageCard>

                    <ShowPageCard title="Status">
                        <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                                {discount.is_active && !discount.is_expired ? (
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                ) : (
                                    <XCircle className="h-5 w-5 text-red-500" />
                                )}
                                <span className="font-medium dark:text-gray-100">
                                    {discount.is_active && !discount.is_expired ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            {discount.start_date && new Date(discount.start_date) > new Date() && (
                                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                                    Starts {new Date(discount.start_date).toLocaleDateString()}
                                </p>
                            )}
                            {discount.end_date && new Date(discount.end_date) < new Date() && (
                                <p className="text-sm text-red-600 dark:text-red-400">
                                    Expired on {new Date(discount.end_date).toLocaleDateString()}
                                </p>
                            )}
                        </div>
                    </ShowPageCard>

                    <ShowPageCard title="Minimum Purchase">
                        <div className="flex items-center space-x-3">
                            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full">
                                <DollarSign className="h-6 w-6 text-purple-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold dark:text-gray-100">
                                    {discount.min_subtotal ? `$${discount.min_subtotal.toFixed(2)}` : 'None'}
                                </p>
                                <p className="text-sm text-muted-foreground dark:text-gray-400">
                                    Minimum subtotal required
                                </p>
                            </div>
                        </div>
                    </ShowPageCard>
                </div>

                {/* Main Information Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    <ShowPageCard title="Discount Details">
                        <InfoGrid
                            items={discountDetails}
                            columns={1}
                        />
                    </ShowPageCard>

                    <ShowPageCard title="Date Information">
                        <InfoGrid
                            items={dateInfo}
                            columns={1}
                        />
                    </ShowPageCard>
                </div>

                {/* Description Card */}
                {discount.description && (
                    <ShowPageCard title="Description">
                        <p className="whitespace-pre-wrap dark:text-gray-300">{discount.description}</p>
                    </ShowPageCard>
                )}

                {/* Usage Instructions Card */}
                <ShowPageCard title="How to Use">
                    <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                            <div className="bg-primary/10 p-2 rounded-full mt-1">
                                <Tag className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium dark:text-gray-100">Discount Code</p>
                                <code className="text-sm bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded mt-1 inline-block">
                                    {discount.code}
                                </code>
                                <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                                    Enter this code at checkout to apply the discount.
                                </p>
                            </div>
                        </div>

                        {discount.min_subtotal && (
                            <div className="flex items-start space-x-3">
                                <div className="bg-primary/10 p-2 rounded-full mt-1">
                                    <DollarSign className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium dark:text-gray-100">Minimum Purchase Required</p>
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        Order subtotal must be at least ${discount.min_subtotal.toFixed(2)} to use this discount.
                                    </p>
                                </div>
                            </div>
                        )}

                        {discount.max_discount_amount && (
                            <div className="flex items-start space-x-3">
                                <div className="bg-primary/10 p-2 rounded-full mt-1">
                                    <Info className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium dark:text-gray-100">Maximum Discount</p>
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        Maximum discount amount is ${discount.max_discount_amount.toFixed(2)}.
                                    </p>
                                </div>
                            </div>
                        )}

                        {discount.usage_limit && (
                            <div className="flex items-start space-x-3">
                                <div className="bg-primary/10 p-2 rounded-full mt-1">
                                    <Users className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                    <p className="font-medium dark:text-gray-100">Limited Usage</p>
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        This discount can be used {discount.usage_limit} time{discount.usage_limit !== 1 ? 's' : ''} total.
                                        {discount.remaining_uses !== null && ` ${discount.remaining_uses} remaining.`}
                                    </p>
                                </div>
                            </div>
                        )}

                        {discount.start_date && new Date(discount.start_date) > new Date() && (
                            <div className="flex items-start space-x-3">
                                <div className="bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-full mt-1">
                                    <Calendar className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <div>
                                    <p className="font-medium dark:text-gray-100">Future Discount</p>
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        This discount will become available on {new Date(discount.start_date).toLocaleDateString()}.
                                    </p>
                                </div>
                            </div>
                        )}

                        {discount.end_date && new Date(discount.end_date) > new Date() && !discount.is_expired && (
                            <div className="flex items-start space-x-3">
                                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full mt-1">
                                    <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="font-medium dark:text-gray-100">Valid Until</p>
                                    <p className="text-sm text-muted-foreground dark:text-gray-400">
                                        This discount is valid until {new Date(discount.end_date).toLocaleDateString()}.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </ShowPageCard>
            </ShowPageLayout>
        </AppLayout>
    );
}