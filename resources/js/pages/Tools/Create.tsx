import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, Wrench, Ruler, Calendar, Info } from 'lucide-react';

// Import reusable components
import PageContainer from '@/components/layouts/create/PageContainer';
import PageHeader from '@/components/layouts/create/PageHeader';
import FormCard from '@/components/layouts/create/FormCard';
import { FormGrid, FormField } from '@/components/layouts/create/FormSection';
import ActionButtons from '@/components/layouts/create/ActionButtons';

export default function ToolsCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        type: 'torque_wrench',
        manufacturer: '',
        model: '',
        serial_number: '',
        range_min: '',
        range_max: '',
        unit: 'nm',
        accuracy: '',
        status: 'active',
        calibration_frequency_days: '365',
        last_calibration_date: '',
        location: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/tools');
    };

    return (
        <AppLayout>
            <Head title="Add Tool" />
            
            <PageContainer>
                <PageHeader 
                    title="Add New Tool"
                    subtitle="Register a new precision tool or equipment into the system"
                    backUrl="/tools"
                />

                <form onSubmit={handleSubmit} className="space-y-6 pb-12">
                    {/* Tool Specifications */}
                    <FormCard 
                        title="Tool Specifications"
                        icon={<Wrench className="h-5 w-5" />}
                        iconColor="text-primary"
                    >
                        <FormGrid>
                            <FormField label="Tool Name" required>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g., Digital Torque Wrench"
                                    required
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        focus:border-primary 
                                        focus:ring-primary/10 
                                        w-full
                                        transition-all
                                        duration-200
                                    "
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive font-medium mt-1">{errors.name}</p>
                                )}
                            </FormField>

                            <FormField label="Tool Type" required>
                                <Select 
                                    value={data.type} 
                                    onValueChange={(value) => setData('type', value as any)}
                                >
                                    <SelectTrigger className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    ">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="torque_wrench">Torque Wrench</SelectItem>
                                        <SelectItem value="caliper">Caliper</SelectItem>
                                        <SelectItem value="micrometer">Micrometer</SelectItem>
                                        <SelectItem value="gauge">Gauge</SelectItem>
                                        <SelectItem value="scanner">Diagnostic Scanner</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>

                            <FormField label="Manufacturer">
                                <Input
                                    id="manufacturer"
                                    value={data.manufacturer}
                                    onChange={(e) => setData('manufacturer', e.target.value)}
                                    placeholder="e.g., Snap-on"
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Model Number">
                                <Input
                                    id="model"
                                    value={data.model}
                                    onChange={(e) => setData('model', e.target.value)}
                                    placeholder="e.g., ATECH3FR250B"
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        font-mono
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Serial Number">
                                <Input
                                    id="serial_number"
                                    value={data.serial_number}
                                    onChange={(e) => setData('serial_number', e.target.value)}
                                    placeholder="Unique ID/Barcode"
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        font-mono
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Location">
                                <Input
                                    id="location"
                                    value={data.location}
                                    onChange={(e) => setData('location', e.target.value)}
                                    placeholder="e.g., Workshop A, Shelf 3"
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>
                        </FormGrid>
                    </FormCard>

                    {/* Measurement Range */}
                    <FormCard 
                        title="Measurement Range"
                        icon={<Ruler className="h-4 w-4" />}
                        iconColor="text-emerald-600 dark:text-emerald-500"
                        contentClassName="space-y-4"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField label="Range Min">
                                <Input
                                    id="range_min"
                                    type="number"
                                    value={data.range_min}
                                    onChange={(e) => setData('range_min', e.target.value)}
                                    placeholder="Minimum value"
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Range Max">
                                <Input
                                    id="range_max"
                                    type="number"
                                    value={data.range_max}
                                    onChange={(e) => setData('range_max', e.target.value)}
                                    placeholder="Maximum value"
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Unit">
                                <Select 
                                    value={data.unit} 
                                    onValueChange={(value) => setData('unit', value as any)}
                                >
                                    <SelectTrigger className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    ">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="nm">Nm (Newton meters)</SelectItem>
                                        <SelectItem value="ft_lb">ft-lb (Foot pounds)</SelectItem>
                                        <SelectItem value="mm">mm (Millimeters)</SelectItem>
                                        <SelectItem value="inch">in (Inches)</SelectItem>
                                        <SelectItem value="psi">PSI (Pounds per square inch)</SelectItem>
                                        <SelectItem value="bar">Bar</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                        </div>

                        <FormField label="Accuracy">
                            <Input
                                id="accuracy"
                                value={data.accuracy}
                                onChange={(e) => setData('accuracy', e.target.value)}
                                placeholder="e.g., ±0.01 mm / ±1%"
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full
                                "
                            />
                        </FormField>
                    </FormCard>

                    {/* Compliance & Maintenance */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <FormCard 
                            title="Calibration Schedule"
                            icon={<Calendar className="h-4 w-4" />}
                            iconColor="text-amber-600 dark:text-amber-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Calibration Interval (Days)" required>
                                <Input
                                    id="calibration_frequency_days"
                                    type="number"
                                    value={data.calibration_frequency_days}
                                    onChange={(e) => setData('calibration_frequency_days', e.target.value)}
                                    placeholder="e.g., 365"
                                    required
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    "
                                />
                            </FormField>

                            <FormField label="Last Calibration Date">
                                <Input
                                    id="last_calibration_date"
                                    type="date"
                                    value={data.last_calibration_date}
                                    onChange={(e) => setData('last_calibration_date', e.target.value)}
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full 
                                        [color-scheme:light:dark]
                                    "
                                />
                            </FormField>
                        </FormCard>

                        <FormCard 
                            title="Tool Status"
                            icon={<Info className="h-4 w-4" />}
                            iconColor="text-purple-600 dark:text-purple-500"
                            contentClassName="space-y-4"
                        >
                            <FormField label="Current Status">
                                <Select 
                                    value={data.status} 
                                    onValueChange={(value) => setData('status', value as any)}
                                >
                                    <SelectTrigger className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        w-full
                                    ">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="
                                        bg-white 
                                        dark:bg-gray-900 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100
                                    ">
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="inactive">Inactive</SelectItem>
                                        <SelectItem value="under_maintenance">Under Maintenance</SelectItem>
                                        <SelectItem value="retired">Retired</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                        </FormCard>
                    </div>

                    {/* Notes */}
                    <FormCard 
                        title="Additional Information"
                        icon={<Info className="h-4 w-4" />}
                        iconColor="text-purple-600 dark:text-purple-500"
                        contentClassName="space-y-4"
                    >
                        <FormField label="Notes">
                            <Textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                placeholder="Add calibration requirements, handling instructions, or special notes..."
                                className="
                                    bg-white 
                                    dark:bg-gray-950 
                                    border-gray-200 
                                    dark:border-gray-800 
                                    text-gray-900 
                                    dark:text-gray-100 
                                    w-full 
                                    min-h-[120px]
                                    resize-y
                                "
                            />
                        </FormField>
                    </FormCard>

                    {/* Action Buttons */}
                    <ActionButtons 
                        cancelUrl="/tools"
                        submitLabel="Save Tool"
                        isSubmitting={processing}
                    />
                </form>
            </PageContainer>
        </AppLayout>
    );
}