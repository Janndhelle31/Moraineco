import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building2, User, Car, DollarSign, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface CustomerSummaryCardsProps {
    summary?: {
        total_customers?: number;
        individual_count?: number;
        business_count?: number;
        vip_count?: number;
        total_vehicles?: number;
        total_spent?: number;
        active_customers?: number;
        avg_spent_per_customer?: number;
        new_customers_this_month?: number;
        customers_with_vehicles?: number;
    };
}

export function CustomerSummaryCards({ summary }: CustomerSummaryCardsProps) {
    const [showAll, setShowAll] = useState(false);

    // Provide default values if summary or its properties are undefined
    const totalCustomers = summary?.total_customers ?? 0;
    const individualCount = summary?.individual_count ?? 0;
    const businessCount = summary?.business_count ?? 0;
    const vipCount = summary?.vip_count ?? 0;
    const totalVehicles = summary?.total_vehicles ?? 0;
    const totalSpent = summary?.total_spent ?? 0;
    const activeCustomers = summary?.active_customers ?? 0;
    const avgSpentPerCustomer = summary?.avg_spent_per_customer ?? 0;
    const newCustomersThisMonth = summary?.new_customers_this_month ?? 0;
    const customersWithVehicles = summary?.customers_with_vehicles ?? 0;

    const activePercentage = totalCustomers > 0 ? Math.round((activeCustomers / totalCustomers) * 100) : 0;
    const vehiclesPerCustomer = totalCustomers > 0 ? (totalVehicles / totalCustomers).toFixed(1) : 0;

    return (
        <div className="space-y-4">
            {/* First Row - Main Stats (Always Visible) */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Total Customers
                        </CardTitle>
                        <Users className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {totalCustomers.toLocaleString()}
                        </div>
                        <div className="flex items-center justify-between mt-1">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Active: {activeCustomers.toLocaleString()}
                            </p>
                            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                                {activePercentage}% active
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Total Revenue
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            ${totalSpent.toLocaleString()}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Avg. ${avgSpentPerCustomer.toLocaleString()}/customer
                        </p>
                    </CardContent>
                </Card>

                <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Total Vehicles
                        </CardTitle>
                        <Car className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {totalVehicles.toLocaleString()}
                        </div>
                        <div className="flex items-center justify-between mt-1">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {vehiclesPerCustomer} avg per customer
                            </p>
                            <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                                {customersWithVehicles} owners
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="dark:bg-gray-800 dark:border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            New This Month
                        </CardTitle>
                        <User className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                            +{newCustomersThisMonth}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            New customer acquisitions
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Expand/Collapse Button */}
            <div className="flex justify-center">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAll(!showAll)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                    {showAll ? (
                        <>
                            <ChevronUp className="mr-2 h-4 w-4" />
                            Show Less
                        </>
                    ) : (
                        <>
                            <ChevronDown className="mr-2 h-4 w-4" />
                            Show All Stats
                        </>
                    )}
                </Button>
            </div>

            {/* Expanded Stats - Hidden by default */}
            {showAll && (
                <div className="space-y-4 animate-in slide-in-from-top-2 duration-200">
                    {/* Second Row - Customer Type Breakdown */}
                    <div className="grid gap-3 sm:grid-cols-3">
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Individuals
                                </CardTitle>
                                <User className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {individualCount.toLocaleString()}
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    {totalCustomers > 0 ? Math.round((individualCount / totalCustomers) * 100) : 0}% of total
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Businesses
                                </CardTitle>
                                <Building2 className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {businessCount.toLocaleString()}
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    {totalCustomers > 0 ? Math.round((businessCount / totalCustomers) * 100) : 0}% of total
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    VIP Members
                                </CardTitle>
                                <Star className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                                    {vipCount.toLocaleString()}
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Premium customers
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Third Row - Quick Stats */}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Avg. Revenue/Customer
                                </CardTitle>
                                <DollarSign className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                                    ${avgSpentPerCustomer.toLocaleString()}
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Lifetime value
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Avg. Vehicles/Customer
                                </CardTitle>
                                <Car className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {vehiclesPerCustomer}
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Fleet size average
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Active Rate
                                </CardTitle>
                                <Users className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {activePercentage}%
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Active customers
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="dark:bg-gray-800 dark:border-gray-700">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Conversion Rate
                                </CardTitle>
                                <Star className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                                    {totalCustomers > 0 ? Math.round((vipCount / totalCustomers) * 100) : 0}%
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    VIP conversion
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}