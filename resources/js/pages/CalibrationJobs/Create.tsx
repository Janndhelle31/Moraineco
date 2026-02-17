import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Tool, User } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save } from 'lucide-react';

interface CalibrationJobsCreateProps extends PageProps {
    tools: Tool[];
    technicians: User[];
}

export default function CalibrationJobsCreate({ tools, technicians }: CalibrationJobsCreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        tool_id: '',
        technician_id: '',
        calibration_date: new Date().toISOString().split('T')[0],
        due_date: '',
        notes: '',
    });

    const updateDueDate = (date: string, toolId: string) => {
        const tool = tools.find(t => t.id.toString() === toolId);
        if (tool && date) {
            const calDate = new Date(date);
            calDate.setDate(calDate.getDate() + tool.calibration_frequency_days);
            setData('due_date', calDate.toISOString().split('T')[0]);
        }
    };

    return (
        <AppLayout>
            <Head title="New Calibration Job" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/calibration/jobs">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <h2 className="text-3xl font-bold tracking-tight">New Calibration Job</h2>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    post('/calibration/jobs');
                }}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Job Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="tool_id">Tool *</Label>
                                    <Select 
                                        value={data.tool_id}
                                        onValueChange={(value) => {
                                            setData('tool_id', value);
                                            updateDueDate(data.calibration_date, value);
                                        }}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select tool" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {tools.map((tool) => (
                                                <SelectItem key={tool.id} value={tool.id.toString()}>
                                                    {tool.name} - {tool.manufacturer} {tool.model}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.tool_id && <p className="text-sm text-red-500">{errors.tool_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="technician_id">Technician *</Label>
                                    <Select 
                                        value={data.technician_id}
                                        onValueChange={(value) => setData('technician_id', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select technician" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {technicians.map((tech) => (
                                                <SelectItem key={tech.id} value={tech.id.toString()}>
                                                    {tech.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.technician_id && <p className="text-sm text-red-500">{errors.technician_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="calibration_date">Calibration Date *</Label>
                                    <Input
                                        id="calibration_date"
                                        type="date"
                                        value={data.calibration_date}
                                        onChange={(e) => {
                                            setData('calibration_date', e.target.value);
                                            updateDueDate(e.target.value, data.tool_id);
                                        }}
                                        required
                                    />
                                    {errors.calibration_date && <p className="text-sm text-red-500">{errors.calibration_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="due_date">Due Date *</Label>
                                    <Input
                                        id="due_date"
                                        type="date"
                                        value={data.due_date}
                                        onChange={(e) => setData('due_date', e.target.value)}
                                        required
                                    />
                                    {errors.due_date && <p className="text-sm text-red-500">{errors.due_date}</p>}
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <Label htmlFor="notes">Notes</Label>
                                    <Textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows={4}
                                        placeholder="Any special instructions or notes..."
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end space-x-2">
                            <Button variant="outline" asChild>
                                <Link href="/calibration/jobs">Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Create Job
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}