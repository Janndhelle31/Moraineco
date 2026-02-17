import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save } from 'lucide-react';

interface PartsEditProps extends PageProps {
    part: Part;
}

export default function PartsEdit({ part }: PartsEditProps) {
    const { data, setData, put, processing, errors } = useForm({
        part_number: part.part_number,
        name: part.name,
        description: part.description || '',
        category: part.category,
        manufacturer: part.manufacturer,
        vehicle_make: part.vehicle_make || '',
        vehicle_model: part.vehicle_model || '',
        vehicle_year_from: part.vehicle_year_from?.toString() || '',
        vehicle_year_to: part.vehicle_year_to?.toString() || '',
        oem_number: part.oem_number || '',
        price: part.price.toString(),
        cost: part.cost.toString(),
        stock_quantity: part.stock_quantity.toString(),
        min_stock_level: part.min_stock_level.toString(),
        max_stock_level: part.max_stock_level.toString(),
        location: part.location || '',
        notes: part.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/parts/${part.id}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${part.name}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={`/parts/${part.id}`}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h2 className="text-3xl font-bold tracking-tight">Edit Part</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Part Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="part_number">Part Number *</Label>
                                    <Input
                                        id="part_number"
                                        value={data.part_number}
                                        onChange={(e) => setData('part_number', e.target.value)}
                                        required
                                    />
                                    {errors.part_number && <p className="text-sm text-red-500">{errors.part_number}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="name">Part Name *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="category">Category *</Label>
                                    <Select 
                                        value={data.category}
                                        onValueChange={(value) => setData('category', value as any)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="engine">Engine</SelectItem>
                                            <SelectItem value="transmission">Transmission</SelectItem>
                                            <SelectItem value="brake">Brake</SelectItem>
                                            <SelectItem value="suspension">Suspension</SelectItem>
                                            <SelectItem value="electrical">Electrical</SelectItem>
                                            <SelectItem value="body">Body</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="manufacturer">Manufacturer *</Label>
                                    <Input
                                        id="manufacturer"
                                        value={data.manufacturer}
                                        onChange={(e) => setData('manufacturer', e.target.value)}
                                        required
                                    />
                                    {errors.manufacturer && <p className="text-sm text-red-500">{errors.manufacturer}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="oem_number">OEM Number</Label>
                                    <Input
                                        id="oem_number"
                                        value={data.oem_number}
                                        onChange={(e) => setData('oem_number', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Storage Location</Label>
                                    <Input
                                        id="location"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                        placeholder="e.g., Aisle 1, Shelf B"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="price">Selling Price ($) *</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        required
                                    />
                                    {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="cost">Cost Price ($) *</Label>
                                    <Input
                                        id="cost"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.cost}
                                        onChange={(e) => setData('cost', e.target.value)}
                                        required
                                    />
                                    {errors.cost && <p className="text-sm text-red-500">{errors.cost}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="stock_quantity">Current Stock *</Label>
                                    <Input
                                        id="stock_quantity"
                                        type="number"
                                        min="0"
                                        value={data.stock_quantity}
                                        onChange={(e) => setData('stock_quantity', e.target.value)}
                                        required
                                    />
                                    {errors.stock_quantity && <p className="text-sm text-red-500">{errors.stock_quantity}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="min_stock_level">Minimum Stock Level *</Label>
                                    <Input
                                        id="min_stock_level"
                                        type="number"
                                        min="0"
                                        value={data.min_stock_level}
                                        onChange={(e) => setData('min_stock_level', e.target.value)}
                                        required
                                    />
                                    {errors.min_stock_level && <p className="text-sm text-red-500">{errors.min_stock_level}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="max_stock_level">Maximum Stock Level *</Label>
                                    <Input
                                        id="max_stock_level"
                                        type="number"
                                        min="0"
                                        value={data.max_stock_level}
                                        onChange={(e) => setData('max_stock_level', e.target.value)}
                                        required
                                    />
                                    {errors.max_stock_level && <p className="text-sm text-red-500">{errors.max_stock_level}</p>}
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <Label>Vehicle Compatibility</Label>
                                    <div className="grid grid-cols-4 gap-2">
                                        <Input
                                            placeholder="Make (e.g., Toyota)"
                                            value={data.vehicle_make}
                                            onChange={(e) => setData('vehicle_make', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Model (e.g., Camry)"
                                            value={data.vehicle_model}
                                            onChange={(e) => setData('vehicle_model', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Year From"
                                            value={data.vehicle_year_from}
                                            onChange={(e) => setData('vehicle_year_from', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Year To"
                                            value={data.vehicle_year_to}
                                            onChange={(e) => setData('vehicle_year_to', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={3}
                                    />
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <Label htmlFor="notes">Notes</Label>
                                    <Textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end space-x-2">
                            <Button variant="outline" asChild>
                                <Link href={`/parts/${part.id}`}>Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Update Part
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}