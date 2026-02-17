import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save } from 'lucide-react';

interface VehiclesCreateProps extends PageProps {
    customers: Array<{ id: number; name: string; company: string | null }>;
    selectedCustomerId?: string;
}

export default function VehiclesCreate({ customers, selectedCustomerId }: VehiclesCreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        customer_id: selectedCustomerId || '',
        make: '',
        model: '',
        year: new Date().getFullYear().toString(),
        license_plate: '',
        vin: '',
        engine_type: '',
        transmission: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/vehicles');
    };

    return (
        <AppLayout>
            <Head title="Add Vehicle" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/vehicles">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h2 className="text-3xl font-bold tracking-tight">Add New Vehicle</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Vehicle Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="customer_id">Owner *</Label>
                                    <Select 
                                        value={data.customer_id}
                                        onValueChange={(value) => setData('customer_id', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select customer" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {customers.map((customer) => (
                                                <SelectItem key={customer.id} value={customer.id.toString()}>
                                                    {customer.name} {customer.company ? `(${customer.company})` : ''}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.customer_id && <p className="text-sm text-red-500">{errors.customer_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="license_plate">License Plate *</Label>
                                    <Input
                                        id="license_plate"
                                        value={data.license_plate}
                                        onChange={(e) => setData('license_plate', e.target.value.toUpperCase())}
                                        placeholder="ABC-1234"
                                        required
                                    />
                                    {errors.license_plate && <p className="text-sm text-red-500">{errors.license_plate}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="make">Make *</Label>
                                    <Input
                                        id="make"
                                        value={data.make}
                                        onChange={(e) => setData('make', e.target.value)}
                                        required
                                    />
                                    {errors.make && <p className="text-sm text-red-500">{errors.make}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="model">Model *</Label>
                                    <Input
                                        id="model"
                                        value={data.model}
                                        onChange={(e) => setData('model', e.target.value)}
                                        required
                                    />
                                    {errors.model && <p className="text-sm text-red-500">{errors.model}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="year">Year *</Label>
                                    <Input
                                        id="year"
                                        type="number"
                                        min="1900"
                                        max={new Date().getFullYear() + 1}
                                        value={data.year}
                                        onChange={(e) => setData('year', e.target.value)}
                                        required
                                    />
                                    {errors.year && <p className="text-sm text-red-500">{errors.year}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="vin">VIN *</Label>
                                    <Input
                                        id="vin"
                                        value={data.vin}
                                        onChange={(e) => setData('vin', e.target.value.toUpperCase())}
                                        placeholder="1HGCM82633A123456"
                                        required
                                    />
                                    {errors.vin && <p className="text-sm text-red-500">{errors.vin}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="engine_type">Engine Type</Label>
                                    <Select 
                                        value={data.engine_type}
                                        onValueChange={(value) => setData('engine_type', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select engine type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="V4">V4</SelectItem>
                                            <SelectItem value="V6">V6</SelectItem>
                                            <SelectItem value="V8">V8</SelectItem>
                                            <SelectItem value="Electric">Electric</SelectItem>
                                            <SelectItem value="Hybrid">Hybrid</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="transmission">Transmission</Label>
                                    <Select 
                                        value={data.transmission}
                                        onValueChange={(value) => setData('transmission', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select transmission" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Automatic">Automatic</SelectItem>
                                            <SelectItem value="Manual">Manual</SelectItem>
                                            <SelectItem value="CVT">CVT</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <Label htmlFor="notes">Notes</Label>
                                    <Textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows={4}
                                        placeholder="Any additional information about the vehicle..."
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end space-x-2">
                            <Button variant="outline" asChild>
                                <Link href="/vehicles">Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Save Vehicle
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}