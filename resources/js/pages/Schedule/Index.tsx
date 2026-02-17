import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

interface ScheduleIndexProps extends PageProps {
    technicians: Array<{ id: number; name: string }>;
    defaultView: string;
}

export default function ScheduleIndex({ technicians, defaultView }: ScheduleIndexProps) {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedTechnician, setSelectedTechnician] = useState<string>('all');

    const fetchEvents = async (start: Date, end: Date) => {
        setLoading(true);
        try {
            const response = await fetch(`/schedule/events?start=${start.toISOString()}&end=${end.toISOString()}`);
            const data = await response.json();
            setEvents(data);
        } catch (error) {
            console.error('Failed to fetch events:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDateRangeChange = (arg: any) => {
        fetchEvents(arg.start, arg.end);
    };

    const handleEventClick = (arg: any) => {
        const { extendedProps } = arg.event;
        if (extendedProps.url) {
            router.visit(extendedProps.url);
        }
    };

    return (
        <AppLayout>
            <Head title="Schedule" />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight flex items-center">
                        <CalendarIcon className="mr-2 h-8 w-8" />
                        Calibration Schedule
                    </h2>
                    <div className="flex items-center space-x-2">
                        <select
                            className="border rounded-md px-3 py-2"
                            value={selectedTechnician}
                            onChange={(e) => setSelectedTechnician(e.target.value)}
                        >
                            <option value="all">All Technicians</option>
                            {technicians.map((tech) => (
                                <option key={tech.id} value={tech.id}>
                                    {tech.name}
                                </option>
                            ))}
                        </select>
                        <Button variant="outline">
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Pending Jobs</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">5</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">3</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">2</div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardContent className="p-4">
                        {loading && (
                            <div className="text-center py-4">Loading schedule...</div>
                        )}
                        <FullCalendar
                            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                            headerToolbar={{
                                left: 'prev,next today',
                                center: 'title',
                                right: 'dayGridMonth,timeGridWeek,timeGridDay'
                            }}
                            initialView={defaultView}
                            events={events}
                            datesSet={handleDateRangeChange}
                            eventClick={handleEventClick}
                            height="auto"
                            slotMinTime="08:00:00"
                            slotMaxTime="18:00:00"
                            allDaySlot={false}
                        />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}