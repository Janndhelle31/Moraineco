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
import { Plus, Search, Edit, Trash2, Eye, Package, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface PartsProps extends PageProps {
    parts: {
        data: Part[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search?: string;
        category?: string;
    };
}

export default function PartsIndex({ parts, filters }: PartsProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/parts', { search }, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this part?')) {
            router.delete(`/parts/${id}`);
        }
    };

    const getStockStatus = (part: Part) => {
        const ratio = part.stock_quantity / part.min_stock_level;
        if (part.stock_quantity <= 0) {
            return <Badge variant="destructive">Out of Stock</Badge>;
        }
        if (part.stock_quantity <= part.min_stock_level) {
            return <Badge variant="warning" className="bg-yellow-100 text-yellow-800">Low Stock</Badge>;
        }
        if (part.stock_quantity >= part.max_stock_level) {
            return <Badge variant="success" className="bg-green-100 text-green-800">In Stock</Badge>;
        }
        return <Badge variant="outline" className="bg-blue-100 text-blue-800">Normal</Badge>;
    };

    return (
        <AppLayout>
            <Head title="Car Parts" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Car Parts</h2>
                    <Button asChild>
                        <Link href="/parts/create">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Part
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Parts Inventory</CardTitle>
                        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                            <Input
                                type="text"
                                placeholder="Search by part #, name, manufacturer..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Button type="submit" size="icon">
                                <Search className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Part #</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Manufacturer</TableHead>
                                    <TableHead>Vehicle Compatibility</TableHead>
                                    <TableHead>Stock</TableHead>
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
                                            {part.vehicle_make && part.vehicle_model ? (
                                                <span className="text-sm">
                                                    {part.vehicle_make} {part.vehicle_model}
                                                    {part.vehicle_year_from && part.vehicle_year_to && 
                                                        ` (${part.vehicle_year_from}-${part.vehicle_year_to})`
                                                    }
                                                </span>
                                            ) : (
                                                'Universal'
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                <Package className="h-4 w-4" />
                                                <span>{part.stock_quantity}</span>
                                                {part.stock_quantity <= part.min_stock_level && (
                                                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>${part.price.toFixed(2)}</TableCell>
                                        <TableCell>{part.location || '-'}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end space-x-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/parts/${part.id}`}>
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/parts/${part.id}/edit`}>
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon" 
                                                    onClick={() => handleDelete(part.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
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
                                        onClick={() => router.get('/parts', { page: parts.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {parts.current_page < parts.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/parts', { page: parts.current_page + 1 })}
                                    >
                                        Next
                                    </Button>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}