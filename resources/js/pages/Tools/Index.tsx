import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Tool } from '@/types';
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
import { Plus, Search, Edit, Trash2, Eye, Calendar, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface ToolsProps extends PageProps {
    tools: {
        data: Tool[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search?: string;
        status?: string;
    };
}

export default function ToolsIndex({ tools, filters }: ToolsProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/tools', { search }, { preserveState: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this tool?')) {
            router.delete(`/tools/${id}`);
        }
    };

    const getStatusBadge = (tool: Tool) => {
        if (tool.status !== 'active') {
            return <Badge variant="secondary">{tool.status}</Badge>;
        }

        if (tool.next_calibration_date) {
            const daysUntil = Math.ceil(
                (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );

            if (daysUntil < 0) {
                return <Badge variant="destructive">Overdue</Badge>;
            }
            if (daysUntil <= 7) {
                return <Badge variant="warning" className="bg-yellow-100 text-yellow-800">Due Soon</Badge>;
            }
        }

        return <Badge variant="success" className="bg-green-100 text-green-800">Active</Badge>;
    };

    return (
        <AppLayout>
            <Head title="Tools & Equipment" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Tools & Equipment</h2>
                    <Button asChild>
                        <Link href="/tools/create">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Tool
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Tool Inventory</CardTitle>
                        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                            <Input
                                type="text"
                                placeholder="Search tools..."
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
                                    <TableHead>Name/Model</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Serial Number</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Last Calibration</TableHead>
                                    <TableHead>Next Calibration</TableHead>
                                    <TableHead>Location</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {tools.data.map((tool) => (
                                    <TableRow key={tool.id}>
                                        <TableCell>
                                            <div>
                                                <p className="font-medium">{tool.name}</p>
                                                <p className="text-sm text-muted-foreground">{tool.manufacturer} {tool.model}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="capitalize">{tool.type.replace('_', ' ')}</TableCell>
                                        <TableCell>{tool.serial_number}</TableCell>
                                        <TableCell>{getStatusBadge(tool)}</TableCell>
                                        <TableCell>
                                            {tool.last_calibration_date 
                                                ? new Date(tool.last_calibration_date).toLocaleDateString()
                                                : 'Never'
                                            }
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center">
                                                <Calendar className="mr-2 h-4 w-4" />
                                                {tool.next_calibration_date 
                                                    ? new Date(tool.next_calibration_date).toLocaleDateString()
                                                    : 'Not scheduled'
                                                }
                                            </div>
                                        </TableCell>
                                        <TableCell>{tool.location}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end space-x-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/tools/${tool.id}`}>
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/tools/${tool.id}/edit`}>
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon" 
                                                    onClick={() => handleDelete(tool.id)}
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
                                Showing {tools.data.length} of {tools.total} tools
                            </p>
                            <div className="flex space-x-2">
                                {tools.current_page > 1 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/tools', { page: tools.current_page - 1 })}
                                    >
                                        Previous
                                    </Button>
                                )}
                                {tools.current_page < tools.last_page && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get('/tools', { page: tools.current_page + 1 })}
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