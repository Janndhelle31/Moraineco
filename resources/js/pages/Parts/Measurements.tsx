import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Part } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save, Ruler } from 'lucide-react';
import { useState } from 'react';

interface MeasurementsProps extends PageProps {
    part: Part;
}

export default function Measurements({ part }: MeasurementsProps) {
    const [measurements, setMeasurements] = useState({
        length: '',
        width: '',
        height: '',
        weight: '',
        tolerance: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(`/parts/${part.id}/measurements`, measurements);
    };

    return (
        <AppLayout>
            <Head title={`${part.name} - Measurements`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={`/parts/${part.id}`}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Part Measurements</h2>
                        <p className="text-muted-foreground">{part.name} - {part.part_number}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Ruler className="mr-2 h-5 w-5" />
                                Enter Measurements
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="length">Length (mm)</Label>
                                    <Input
                                        id="length"
                                        type="number"
                                        step="0.01"
                                        value={measurements.length}
                                        onChange={(e) => setMeasurements({...measurements, length: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="width">Width (mm)</Label>
                                    <Input
                                        id="width"
                                        type="number"
                                        step="0.01"
                                        value={measurements.width}
                                        onChange={(e) => setMeasurements({...measurements, width: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="height">Height (mm)</Label>
                                    <Input
                                        id="height"
                                        type="number"
                                        step="0.01"
                                        value={measurements.height}
                                        onChange={(e) => setMeasurements({...measurements, height: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="weight">Weight (kg)</Label>
                                    <Input
                                        id="weight"
                                        type="number"
                                        step="0.01"
                                        value={measurements.weight}
                                        onChange={(e) => setMeasurements({...measurements, weight: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="tolerance">Tolerance (±mm)</Label>
                                    <Input
                                        id="tolerance"
                                        type="number"
                                        step="0.001"
                                        value={measurements.tolerance}
                                        onChange={(e) => setMeasurements({...measurements, tolerance: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2 col-span-2">
                                    <Label htmlFor="notes">Measurement Notes</Label>
                                    <textarea
                                        id="notes"
                                        className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2"
                                        value={measurements.notes}
                                        onChange={(e) => setMeasurements({...measurements, notes: e.target.value})}
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <div className="flex justify-end p-6">
                            <Button type="submit">
                                <Save className="mr-2 h-4 w-4" />
                                Save Measurements
                            </Button>
                        </div>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}