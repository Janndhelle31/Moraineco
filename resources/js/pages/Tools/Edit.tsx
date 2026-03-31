import { Head, Link } from '@inertiajs/react';
import { Tool } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Ruler, Calendar, Info, Wrench } from 'lucide-react';

// Import reusable components
import PageContainer from '@/components/layouts/create/PageContainer';
import PageHeader from '@/components/layouts/create/PageHeader';
import FormCard from '@/components/layouts/create/FormCard';
import { FormGrid, FormField } from '@/components/layouts/create/FormSection';
import ActionButtons from '@/components/layouts/create/ActionButtons';

interface ToolsEditProps {
    tool: Tool;
}

export default function ToolsEdit({ tool }: ToolsEditProps) {
    return (
        <AppLayout>
            <Head title={`Edit ${tool.name}`} />
            
            <PageContainer>
                <PageHeader 
                    title="Edit Tool"
                    subtitle={tool.serial_number || "System Asset"}
                    backUrl={`/tools/${tool.id}`}
                />

                <form className="space-y-6 pb-12">
                    {/* Asset Specifications */}
                    <FormCard 
                        title="Asset Specifications"
                        icon={<Wrench className="h-5 w-5" />}
                        iconColor="text-blue-600 dark:text-blue-500"
                    >
                        <FormGrid>
                            <FormField label="Tool Name" required>
                                <Input 
                                    className="
                                        bg-white 
                                        dark:bg-gray-950 
                                        border-gray-200 
                                        dark:border-gray-800 
                                        text-gray-900 
                                        dark:text-gray-100 
                                        focus:border-blue-500 
                                        focus:ring-blue-500/10 
                                        w-full
                                        transition-all
                                        duration-200
                                    " 
                                    defaultValue={tool.name ?? ''} 
                                />
                            </FormField>
                            
                            <FormField label="Tool Type">
                                <Select defaultValue={tool.type}>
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
                                    <SelectContent>
                                        <SelectItem value="torque_wrench">Torque Wrench</SelectItem>
                                        <SelectItem value="caliper">Caliper</SelectItem>
                                        <SelectItem value="micrometer">Micrometer</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormField>
                            
                            <FormField label="Manufacturer">
                                <Input 
                                    defaultValue={tool.manufacturer ?? ''} 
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
                                    defaultValue={tool.model ?? ''} 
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
                        </FormGrid>
                    </FormCard>

                    {/* Calibration Limits & Compliance Schedule */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <FormCard 
                            title="Calibration Limits"
                            icon={<Ruler className="h-4 w-4" />}
                            iconColor="text-emerald-600 dark:text-emerald-500"
                            contentClassName="space-y-4"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <Input 
                                    type="number" 
                                    placeholder="Min" 
                                    defaultValue={tool.range_min ?? ''} 
                                    className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800"
                                />
                                <Input 
                                    type="number" 
                                    placeholder="Max" 
                                    defaultValue={tool.range_max ?? ''} 
                                    className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800"
                                />
                            </div>
                            <Input 
                                defaultValue={tool.accuracy ?? ''} 
                                placeholder="Accuracy (e.g. ±0.01)" 
                                className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800"
                            />
                        </FormCard>

                        <FormCard 
                            title="Compliance Schedule"
                            icon={<Calendar className="h-4 w-4" />}
                            iconColor="text-amber-600 dark:text-amber-500"
                            contentClassName="space-y-4"
                        >
                            <div className="flex gap-4">
                                <Input 
                                    type="number" 
                                    defaultValue={tool.calibration_frequency_days ?? ''} 
                                    placeholder="Frequency (days)" 
                                    className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 w-full"
                                />
                                <Input 
                                    type="date" 
                                    defaultValue={tool.last_calibration_date ?? ''} 
                                    className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 w-full [color-scheme:light dark]"
                                />
                            </div>
                            <Select defaultValue={tool.status}>
                                <SelectTrigger className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="calibration_due">Calibration Due</SelectItem>
                                    <SelectItem value="maintenance">Maintenance</SelectItem>
                                    <SelectItem value="retired">Retired</SelectItem>
                                </SelectContent>
                            </Select>
                        </FormCard>
                    </div>

                    {/* Additional Information */}
                    <FormCard 
                        title="Additional Information"
                        icon={<Info className="h-4 w-4" />}
                        iconColor="text-purple-600 dark:text-purple-500"
                        contentClassName="space-y-4"
                    >
                        <FormField label="Location">
                            <Input 
                                defaultValue={tool.location ?? ''} 
                                placeholder="e.g., Workshop A, Shelf 3" 
                                className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 w-full"
                            />
                        </FormField>
                        
                        <FormField label="Serial Number">
                            <Input 
                                defaultValue={tool.serial_number ?? ''} 
                                placeholder="Enter serial number" 
                                className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 font-mono w-full"
                            />
                        </FormField>
                        
                        <FormField label="Measurement Unit">
                            <Select defaultValue={tool.unit}>
                                <SelectTrigger className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="mm">mm (Millimeters)</SelectItem>
                                    <SelectItem value="in">in (Inches)</SelectItem>
                                    <SelectItem value="nm">Nm (Newton meters)</SelectItem>
                                    <SelectItem value="ft-lb">ft-lb (Foot pounds)</SelectItem>
                                    <SelectItem value="μm">μm (Micrometers)</SelectItem>
                                </SelectContent>
                            </Select>
                        </FormField>
                        
                        <FormField label="Notes">
                            <Textarea 
                                defaultValue={tool.notes ?? ''} 
                                placeholder="Additional notes, maintenance history, special instructions..." 
                                className="bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 w-full min-h-[100px]"
                            />
                        </FormField>
                    </FormCard>

                    <ActionButtons cancelUrl={`/tools/${tool.id}`} />
                </form>
            </PageContainer>
        </AppLayout>
    );
}