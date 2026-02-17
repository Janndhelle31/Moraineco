import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Download, DollarSign, TrendingUp, Package } from 'lucide-react';

interface ValuationProps extends PageProps {
    valuation: {
        total_cost: number;
        total_retail: number;
        potential_profit: number;
        total_items: number;
        unique_parts: number;
        low_stock_count: number;
    };
    parts: Array<{
        id: number;
        name: string;
        part_number: string;
        stock: number;
        cost: number;
        value: number;
        price: number;
        potential_value: number;
    }>;
}

export default function Valuation({ valuation, parts }: ValuationProps) {
    return (
        <AppLayout>
            <Head title="Inventory Valuation" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Inventory Valuation</h2>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Cost Value</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${valuation.total_cost.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">Based on purchase cost</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Retail Value</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${valuation.total_retail.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">Based on selling price</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Potential Profit</CardTitle>
                            <TrendingUp className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                ${valuation.potential_profit.toLocaleString()}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {((valuation.potential_profit / valuation.total_cost) * 100).toFixed(1)}% margin
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{valuation.total_items}</div>
                            <p className="text-xs text-muted-foreground">
                                {valuation.unique_parts} unique parts
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Valuation Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Detailed Valuation</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Part #</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Unit Cost</TableHead>
                                    <TableHead>Total Cost</TableHead>
                                    <TableHead>Unit Price</TableHead>
                                    <TableHead>Total Retail</TableHead>
                                    <TableHead>Potential Profit</TableHead>
                                    <TableHead>Margin</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {parts.map((part) => {
                                    const profit = part.potential_value - part.value;
                                    const margin = part.value > 0 ? (profit / part.value) * 100 : 0;
                                    
                                    return (
                                        <TableRow key={part.id}>
                                            <TableCell className="font-medium">{part.part_number}</TableCell>
                                            <TableCell>
                                                <Link 
                                                    href={`/parts/${part.id}`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    {part.name}
                                                </Link>
                                            </TableCell>
                                            <TableCell>{part.stock}</TableCell>
                                            <TableCell>${part.cost.toFixed(2)}</TableCell>
                                            <TableCell>${part.value.toFixed(2)}</TableCell>
                                            <TableCell>${part.price.toFixed(2)}</TableCell>
                                            <TableCell>${part.potential_value.toFixed(2)}</TableCell>
                                            <TableCell className={profit >= 0 ? 'text-green-600' : 'text-red-600'}>
                                                ${profit.toFixed(2)}
                                            </TableCell>
                                            <TableCell>
                                                {margin.toFixed(1)}%
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}