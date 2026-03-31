import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, Tool, User } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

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
        if (tool && date && tool.calibration_frequency_days > 0) {
            const calDate = new Date(date);
            calDate.setDate(calDate.getDate() + tool.calibration_frequency_days);
            setData('due_date', calDate.toISOString().split('T')[0]);
        }
    };

    return (
        <AppLayout>
            <Head title="New Calibration Job" />

            <div className="flex-1 space-y-6 p-4 pt-6 md:p-8 min-h-screen bg-background text-foreground transition-colors">
                
                {/* Header section with max-width for alignment */}
                <div className="flex items-center space-x-4 max-w-4xl mx-auto w-full">
                    <Button 
                        variant="outline" 
                        size="icon" 
                        asChild 
                        className="dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
                    >
                        <Link href="/calibration/jobs">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">New Calibration Job</h2>
                        <p className="text-sm text-muted-foreground">Schedule a new maintenance and calibration task.</p>
                    </div>
                </div>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    post('/calibration/jobs');
                }} className="max-w-4xl mx-auto w-full">
                    
                    {/* Elevated Card with Gray-800 background */}
                    <Card className="dark:bg-gray-800/50 dark:border-gray-800 shadow-xl backdrop-blur-sm overflow-hidden">
                        <CardHeader className="border-b dark:border-gray-800/60 pb-6">
                            <CardTitle className="text-xl">Job Details</CardTitle>
                        </CardHeader>
                        
                        <CardContent className="space-y-6 pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                
                                <div className="space-y-2">
                                    <Label htmlFor="tool_id" className="font-semibold">Tool *</Label>
                                    <Select 
                                        value={data.tool_id}
                                        onValueChange={(value) => {
                                            setData('tool_id', value);
                                            updateDueDate(data.calibration_date, value);
                                        }}
                                    >
                                        <SelectTrigger className={cn(
                                            "dark:bg-gray-900 dark:border-gray-700",
                                            errors.tool_id && "border-destructive focus:ring-destructive"
                                        )}>
                                            <SelectValue placeholder="Select tool" />
                                        </SelectTrigger>
                                        <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                                            {tools.map((tool) => (
                                                <SelectItem key={tool.id} value={tool.id.toString()}>
                                                    {tool.name} <span className="text-muted-foreground ml-1">({tool.manufacturer})</span>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.tool_id && <p className="text-xs text-destructive font-medium">{errors.tool_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="technician_id" className="font-semibold">Technician *</Label>
                                    <Select 
                                        value={data.technician_id}
                                        onValueChange={(value) => setData('technician_id', value)}
                                    >
                                        <SelectTrigger className={cn(
                                            "dark:bg-gray-900 dark:border-gray-700",
                                            errors.technician_id && "border-destructive focus:ring-destructive"
                                        )}>
                                            <SelectValue placeholder="Select technician" />
                                        </SelectTrigger>
                                        <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                                            {technicians.map((tech) => (
                                                <SelectItem key={tech.id} value={tech.id.toString()}>
                                                    {tech.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.technician_id && <p className="text-xs text-destructive font-medium">{errors.technician_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="calibration_date" className="font-semibold">Calibration Date *</Label>
                                    <Input
                                        id="calibration_date"
                                        type="date"
                                        className={cn(
                                            "dark:bg-gray-900 dark:border-gray-700",
                                            errors.calibration_date && "border-destructive focus:ring-destructive"
                                        )}
                                        value={data.calibration_date}
                                        onChange={(e) => {
                                            setData('calibration_date', e.target.value);
                                            updateDueDate(e.target.value, data.tool_id);
                                        }}
                                        required
                                    />
                                    {errors.calibration_date && <p className="text-xs text-destructive font-medium">{errors.calibration_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="due_date" className="font-semibold">Due Date *</Label>
                                    <div className="relative">
                                        <Input
                                            id="due_date"
                                            type="date"
                                            className={cn(
                                                "pr-10 dark:bg-gray-900 dark:border-gray-700",
                                                errors.due_date && "border-destructive focus:ring-destructive"
                                            )}
                                            value={data.due_date}
                                            onChange={(e) => setData('due_date', e.target.value)}
                                            required
                                        />
                                        <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                                    </div>
                                    {errors.due_date && <p className="text-xs text-destructive font-medium">{errors.due_date}</p>}
                                </div>

                                <div className="space-y-2 col-span-1 md:col-span-2">
                                    <Label htmlFor="notes" className="font-semibold">Notes</Label>
                                    <Textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows={4}
                                        placeholder="Add any technical findings or special instructions here..."
                                        className={cn(
                                            "dark:bg-gray-900 dark:border-gray-700 resize-none",
                                            errors.notes && "border-destructive focus:ring-destructive"
                                        )}
                                    />
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="flex justify-end space-x-3 border-t dark:border-gray-800/60 bg-muted/20 dark:bg-gray-900/40 p-6">
                            <Button variant="ghost" asChild className="dark:text-gray-400 dark:hover:bg-gray-800">
                                <Link href="/calibration/jobs">Cancel</Link>
                            </Button>
                            <Button 
                                type="submit" 
                                disabled={processing} 
                                className="px-8 shadow-lg shadow-primary/20"
                            >
                                {processing ? (
                                    'Creating...'
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" />
                                        Create Job
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}