// components/schedule/schedule-controls.tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ScheduleViewMode } from './schedule-config';

interface ScheduleControlsProps {
    selectedDate: Date;
    viewMode: ScheduleViewMode;  // Use ScheduleViewMode instead of ViewMode
    selectedTechnician: string;
    technicians: Array<{ id: number; name: string }>;
    dateRangeText: string;
    onPreviousPeriod: () => void;
    onNextPeriod: () => void;
    onToday: () => void;
    onViewModeChange: (mode: ScheduleViewMode) => void;  // Use ScheduleViewMode
    onTechnicianChange: (value: string) => void;
}

export function ScheduleControls({
    selectedDate,
    viewMode,
    selectedTechnician,
    technicians,
    dateRangeText,
    onPreviousPeriod,
    onNextPeriod,
    onToday,
    onViewModeChange,
    onTechnicianChange,
}: ScheduleControlsProps) {
    return (
        <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardContent className="p-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <Button 
                            variant="outline" 
                            size="icon" 
                            onClick={onPreviousPeriod}
                            className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button 
                            variant="outline" 
                            onClick={onToday}
                            className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            Today
                        </Button>
                        <Button 
                            variant="outline" 
                            size="icon" 
                            onClick={onNextPeriod}
                            className="dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100 ml-2">
                            {dateRangeText}
                        </span>
                    </div>
                    
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <select
                            className="flex h-9 w-full md:w-48 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-gray-500 text-gray-900 dark:text-gray-100"
                            value={selectedTechnician}
                            onChange={(e) => onTechnicianChange(e.target.value)}
                        >
                            <option value="all">All Technicians</option>
                            {technicians.map((tech) => (
                                <option key={tech.id} value={tech.id}>{tech.name}</option>
                            ))}
                        </select>
                        
                        <Tabs value={viewMode} onValueChange={(v) => onViewModeChange(v as ScheduleViewMode)} className="w-full md:w-auto">
                            <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-900">
                                <TabsTrigger 
                                    value="day" 
                                    className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-100"
                                >
                                    Day
                                </TabsTrigger>
                                <TabsTrigger 
                                    value="week" 
                                    className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-100"
                                >
                                    Week
                                </TabsTrigger>
                                <TabsTrigger 
                                    value="month" 
                                    className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-100"
                                >
                                    Month
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}