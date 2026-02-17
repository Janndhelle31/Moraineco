import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Tool } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save } from 'lucide-react';

interface ToolsEditProps extends PageProps {
    tool: Tool;
}

export default function ToolsEdit({ tool }: ToolsEditProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: tool.name,
        type: tool.type,
        manufacturer: tool.manufacturer || '',
        model: tool.model || '',
        serial_number: tool.serial_number || '',
        range_min: tool.range_min?.toString() || '',
        range_max: tool.range_max?.toString() || '',
        unit: tool.unit,
        accuracy: tool.accuracy || '',
        status: tool.status,
        calibration_frequency_days: tool.calibration_frequency_days.toString(),
        last_calibration_date: tool.last_calibration_date || '',
        location: tool.location || '',
        notes: tool.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/tools/${tool.id}`);
    };

    return (
        <AppLayout>
            <Head title={`Edit ${tool.name}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={`/tools/${tool.id}`}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h2 className="text-3xl font-bold tracking-tight">Edit Tool</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Tool Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Tool Name *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="type">Tool Type *</Label>
                                    <Select 
                                        value={data.type}
                                        onValueChange={(value) => setData('type', value as any)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="torque_wrench">Torque Wrench</SelectItem>
                                            <SelectItem value="caliper">Caliper</SelectItem>
                                            <SelectItem value="micrometer">Micrometer</SelectItem>
                                            <SelectItem value="gauge">Gauge</SelectItem>
                                            <SelectItem value="scanner">Diagnostic Scanner</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="manufacturer">Manufacturer</Label>
                                    <Input
                                        id="manufacturer"
                                        value={data.manufacturer}
                                        onChange={(e) => setData('manufacturer', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="model">Model</Label>
                                    <Input
                                        id="model"
                                        value={data.model}
                                        onChange={(e) => setData('model', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="serial_number">Serial Number</Label>
                                    <Input
                                        id="serial_number"
                                        value={data.serial_number}
                                        onChange={(e) => setData('serial_number', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="range_min">Range Min</Label>
                                    <Input
                                        id="range_min"
                                        type="number"
                                        step="0.01"
                                        value={data.range_min}
                                        onChange={(e) => setData('range_min', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="range_max">Range Max</Label>
                                    <Input
                                        id="range_max"
                                        type="number"
                                        step="0.01"
                                        value={data.range_max}
                                        onChange={(e) => setData('range_max', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="unit">Unit</Label>
                                    <Select 
                                        value={data.unit}
                                        onValueChange={(value) => setData('unit', value as any)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="nm">Newton Meter (Nm)</SelectItem>
                                            <SelectItem value="ft_lb">Foot Pound (ft-lb)</SelectItem>
                                            <SelectItem value="mm">Millimeter (mm)</SelectItem>
                                            <SelectItem value="inch">Inch</SelectItem>
                                            <SelectItem value="psi">PSI</SelectItem>
                                            <SelectItem value="bar">Bar</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="accuracy">Accuracy</Label>
                                    <Input
                                        id="accuracy"
                                        value={data.accuracy}
                                        onChange={(e) => setData('accuracy', e.target.value)}
                                        placeholder="e.g., ±0.01mm"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="calibration_frequency_days">Calibration Frequency (days) *</Label>
                                    <Input
                                        id="calibration_frequency_days"
                                        type="number"
                                        min="1"
                                        value={data.calibration_frequency_days}
                                        onChange={(e) => setData('calibration_frequency_days', e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="last_calibration_date">Last Calibration Date</Label>
                                    <Input
                                        id="last_calibration_date"
                                        type="date"
                                        value={data.last_calibration_date}
                                        onChange={(e) => setData('last_calibration_date', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="status">Status</Label>
                                    <Select 
                                        value={data.status}
                                        onValueChange={(value) => setData('status', value as any)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="active">Active</SelectItem>
                                            <SelectItem value="inactive">Inactive</SelectItem>
                                            <SelectItem value="under_maintenance">Under Maintenance</SelectItem>
                                            <SelectItem value="retired">Retired</SelectItem>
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
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end space-x-2">
                            <Button variant="outline" asChild>
                                <Link href={`/tools/${tool.id}`}>Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Update Tool
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}