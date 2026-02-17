import { Head, Link } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Package, ArrowRight } from 'lucide-react';

interface LowStockProps extends PageProps {
    parts: Part[];
    total: number;
}

export default function LowStock({ parts, total }: LowStockProps) {
    return (
        <AppLayout>
            <Head title="Low Stock Alert" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight flex items-center">
                        <AlertTriangle className="mr-2 h-8 w-8 text-yellow-500" />
                        Low Stock Alert
                    </h2>
                    <Button asChild>
                        <Link href="/inventory">
                            <Package className="mr-2 h-4 w-4" />
                            View All Inventory
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Parts Requiring Attention ({total})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {parts.map((part) => (
                                <div key={part.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="font-medium">{part.name}</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Part #: {part.part_number} | Manufacturer: {part.manufacturer}
                                                </p>
                                            </div>
                                            <Badge variant="warning" className="bg-yellow-100 text-yellow-800">
                                                Low Stock
                                            </Badge>
                                        </div>
                                        
                                        <div className="mt-2 grid grid-cols-3 gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">Current Stock</p>
                                                <p className="text-lg font-bold text-yellow-600">{part.stock_quantity}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground">Min Level</p>
                                                <p className="text-lg font-bold">{part.min_stock_level}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-muted-foreground">Max Level</p>
                                                <p className="text-lg font-bold">{part.max_stock_level}</p>
                                            </div>
                                        </div>

                                        <div className="mt-2">
                                            <p className="text-sm">
                                                Suggested Order: <span className="font-bold">{part.max_stock_level - part.stock_quantity}</span> units
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Estimated Cost: ${((part.max_stock_level - part.stock_quantity) * part.cost).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <Button variant="ghost" size="sm" asChild>
                                        <Link href={`/parts/${part.id}/edit`}>
                                            Reorder
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}