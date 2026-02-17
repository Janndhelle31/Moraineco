import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
    Plus, 
    Search, 
    Eye, 
    Package, 
    AlertTriangle, 
    DollarSign,
    Filter,
    Download
} from 'lucide-react';
import { useState } from 'react';

interface InventoryIndexProps extends PageProps {
    parts: {
        data: Part[];
        current_page: number;
        last_page: number;
        total: number;
    };
    summary: {
        total_parts: number;
        total_value: number;
        low_stock_count: number;
        out_of_stock_count: number;
        reorder_suggestions: Array<{
            part: Part;
            current_stock: number;
            suggested_order: number;
            estimated_cost: number;
        }>;
    };
    filters: {
        search?: string;
        category?: string;
        stock_status?: string;
    };
}

export default function InventoryIndex({ parts, summary, filters }: InventoryIndexProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/inventory', { search }, { preserveState: true });
    };

    const getStockBadge = (part: Part) => {
        if (part.stock_quantity <= 0) {
            return <Badge variant="destructive">Out of Stock</Badge>;
        }
        if (part.stock_quantity <= part.min_stock_level) {
            return <Badge variant="warning" className="bg-yellow-100 text-yellow-800">Low Stock</Badge>;
        }
        return <Badge variant="success" className="bg-green-100 text-green-800">In Stock</Badge>;
    };

    return (
        <AppLayout>
            <Head title="Inventory Management" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
                    <div className="flex space-x-2">
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                        <Button asChild>
                            <Link href="/parts/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Part
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Parts</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{summary.total_parts}</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ${summary.total_value.toLocaleString()}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">
                                {summary.low_stock_count}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">
                                {summary.out_of_stock_count}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Inventory Table */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Parts Inventory</CardTitle>
                            <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                                <Input
                                    type="text"
                                    placeholder="Search parts..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                <Button type="submit" size="icon">
                                    <Search className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Part #</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Manufacturer</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Location</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {parts.data.map((part) => (
                                    <TableRow key={part.id}>
                                        <TableCell className="font-medium">{part.part_number}</TableCell>
                                        <TableCell>{part.name}</TableCell>
                                        <TableCell className="capitalize">{part.category}</TableCell>
                                        <TableCell>{part.manufacturer}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                <span className={part.stock_quantity <= part.min_stock_level ? 'font-bold text-yellow-600' : ''}>
                                                    {part.stock_quantity}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    / {part.min_stock_level}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{getStockBadge(part)}</TableCell>
                                        <TableCell>${part.price.toFixed(2)}</TableCell>
                                        <TableCell>{part.location || '-'}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end space-x-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/inventory/part-transactions/${part.id}`}>
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Showing {parts.data.length} of {parts.total} parts
                            </p>
                            <div className="flex space-x-2">
                                {parts.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/inventory', { page: parts.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {parts.current_page < parts.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/inventory', { page: parts.current_page + 1 })}
                                    >
                                        Next
                                    </Button>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Reorder Suggestions */}
                {summary.reorder_suggestions.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <AlertTriangle className="mr-2 h-5 w-5 text-yellow-500" />
                                Reorder Suggestions
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {summary.reorder_suggestions.map((suggestion) => (
                                    <div key={suggestion.part.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div>
                                            <p className="font-medium">{suggestion.part.name}</p>
                                            <p className="text-sm text-muted-foreground">
                                                Part #: {suggestion.part.part_number}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm">
                                                Current: <span className="font-bold text-yellow-600">{suggestion.current_stock}</span>
                                            </p>
                                            <p className="text-sm">
                                                Suggested Order: <span className="font-bold">{suggestion.suggested_order}</span>
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Est. Cost: ${suggestion.estimated_cost.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}