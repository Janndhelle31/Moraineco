import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps, CalibrationJob, Tool } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Save, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface CalibrationJobsEditProps extends PageProps {
    job: CalibrationJob & { tool: Tool };
}

export default function CalibrationJobsEdit({ job }: CalibrationJobsEditProps) {
    const [readings, setReadings] = useState({
        as_found: job.as_found_readings || { reading1: '', reading2: '', reading3: '' },
        as_left: job.as_left_readings || { reading1: '', reading2: '', reading3: '' }
    });

    const { data, setData, put, processing, errors } = useForm({
        status: job.status,
        is_within_tolerance: job.is_within_tolerance || true,
        notes: job.notes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/calibration/jobs/${job.id}`, {
            ...data,
            as_found_readings: readings.as_found,
            as_left_readings: readings.as_left
        });
    };

    const handleComplete = () => {
        setData('status', 'completed');
    };

    return (
        <AppLayout>
            <Head title={`Complete Job #${job.job_number}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={`/calibration/jobs/${job.id}`}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Complete Calibration Job</h2>
                        <p className="text-muted-foreground">Job #{job.job_number} - {job.tool.name}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 md:grid-cols-2">
                        {/* As Found Readings */}
                        <Card>
                            <CardHeader>
                                <CardTitle>As Found Readings</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Reading 1</Label>
                                    <Input
                                        type="number"
                                        step="0.001"
                                        value={readings.as_found.reading1}
                                        onChange={(e) => setReadings({
                                            ...readings,
                                            as_found: { ...readings.as_found, reading1: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Reading 2</Label>
                                    <Input
                                        type="number"
                                        step="0.001"
                                        value={readings.as_found.reading2}
                                        onChange={(e) => setReadings({
                                            ...readings,
                                            as_found: { ...readings.as_found, reading2: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Reading 3</Label>
                                    <Input
                                        type="number"
                                        step="0.001"
                                        value={readings.as_found.reading3}
                                        onChange={(e) => setReadings({
                                            ...readings,
                                            as_found: { ...readings.as_found, reading3: e.target.value }
                                        })}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* As Left Readings */}
                        <Card>
                            <CardHeader>
                                <CardTitle>As Left Readings</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Reading 1</Label>
                                    <Input
                                        type="number"
                                        step="0.001"
                                        value={readings.as_left.reading1}
                                        onChange={(e) => setReadings({
                                            ...readings,
                                            as_left: { ...readings.as_left, reading1: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Reading 2</Label>
                                    <Input
                                        type="number"
                                        step="0.001"
                                        value={readings.as_left.reading2}
                                        onChange={(e) => setReadings({
                                            ...readings,
                                            as_left: { ...readings.as_left, reading2: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Reading 3</Label>
                                    <Input
                                        type="number"
                                        step="0.001"
                                        value={readings.as_left.reading3}
                                        onChange={(e) => setReadings({
                                            ...readings,
                                            as_left: { ...readings.as_left, reading3: e.target.value }
                                        })}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Result and Notes */}
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Result</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <Switch
                                        id="within_tolerance"
                                        checked={data.is_within_tolerance}
                                        onCheckedChange={(checked) => setData('is_within_tolerance', checked)}
                                    />
                                    <Label htmlFor="within_tolerance">Within Tolerance</Label>
                                </div>
                                <Button 
                                    type="button" 
                                    variant={data.status === 'completed' ? 'default' : 'outline'}
                                    onClick={handleComplete}
                                >
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Mark as Completed
                                </Button>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="notes">Notes</Label>
                                <Textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    rows={4}
                                    placeholder="Any observations or notes about the calibration..."
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end space-x-2">
                            <Button variant="outline" asChild>
                                <Link href={`/calibration/jobs/${job.id}`}>Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Save Calibration Results
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}