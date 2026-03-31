import { Head, router } from '@inertiajs/react';
import { PageProps, Tool, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Calendar, Edit, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner,
    HistoryList
} from '@/components/layouts/show';

// Define the interface locally or import from types
interface ToolsShowProps extends PageProps {
    tool: Tool & {
        calibrationJobs?: (CalibrationJob & { technician: { name: string } })[];
    };
}

export default function ToolsShow({ tool }: ToolsShowProps) {
    // Debug: Log the tool object to see what data is actually coming through
    console.log('Tool data:', tool);
    console.log('Calibration jobs:', tool?.calibrationJobs);

    const getStatusBadge = () => {
        if (!tool) return <Badge variant="secondary">Loading...</Badge>;
        
        if (tool.status !== 'active') {
            return <Badge variant="secondary">{tool.status?.replace('_', ' ') || tool.status}</Badge>;
        }

        if (tool.next_calibration_date) {
            const daysUntil = Math.ceil(
                (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );

            if (daysUntil < 0) {
                return <Badge variant="destructive">Overdue</Badge>;
            }
            if (daysUntil <= 7) {
                return (
                    <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                        Due Soon ({daysUntil} days)
                    </Badge>
                );
            }
        }

        return (
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                Active
            </Badge>
        );
    };

    const handleScheduleCalibration = () => {
        router.visit(`/calibration/jobs/create?tool_id=${tool.id}`);
    };

    // Prepare status banners with null checks
    const statusBanners: React.ReactNode[] = [];
    
    if (tool?.status === 'under_maintenance') {
        statusBanners.push(
            <StatusBanner
                key="maintenance"
                type="maintenance"
                message="This tool is currently under maintenance and cannot be used for calibrations."
            />
        );
    }

    if (tool?.next_calibration_date && new Date(tool.next_calibration_date) < new Date()) {
        statusBanners.push(
            <StatusBanner
                key="overdue"
                type="error"
                message={`This tool is overdue for calibration by ${Math.abs(Math.ceil(
                    (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                ))} days. Last calibration was on ${tool.last_calibration_date ? new Date(tool.last_calibration_date).toLocaleDateString() : 'unknown'}.`}
                actions={[
                    {
                        label: 'Schedule Now',
                        onClick: handleScheduleCalibration
                    }
                ]}
            />
        );
    }

    // Prepare history items with null checks and default empty array
    const historyItems = (tool?.calibrationJobs || []).map((job: CalibrationJob & { technician: { name: string } }) => ({
        id: job.id,
        icon: job.status === 'completed' ? 
            <CheckCircle className="h-5 w-5 text-green-500" /> :
            job.status === 'pending' ?
            <Clock className="h-5 w-5 text-yellow-500" /> :
            <AlertTriangle className="h-5 w-5 text-red-500" />,
        title: `Calibration Job #${job.job_number}`,
        subtitle: `Technician: ${job.technician?.name || 'Unknown'}`,
        date: job.calibration_date ? new Date(job.calibration_date).toLocaleDateString() : 'Date unknown',
        metadata: job.certificate_number && `Certificate: ${job.certificate_number}`,
        status: job.status,
        viewUrl: `/calibration/jobs/${job.id}`
    }));

    // Show loading state if tool is not available
    if (!tool) {
        return (
            <AppLayout>
                <Head title="Loading..." />
                <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
                        <p className="text-muted-foreground">Loading tool information...</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <Head title={tool.name} />

            <ShowPageLayout
                title={tool.name || 'Untitled Tool'}
                subtitle={`${tool.manufacturer || 'Unknown'} ${tool.model || ''} • Serial Number: ${tool.serial_number || 'N/A'}`}
                backUrl="/tools"
                statusBadge={getStatusBadge()}
                statusBanners={statusBanners}
                actions={[
                    {
                        label: "Schedule Calibration",
                        onClick: handleScheduleCalibration,
                        icon: <Calendar className="h-4 w-4" />,
                        variant: "outline" as const
                    },
                    {
                        label: "Edit Tool",
                        href: `/tools/${tool.id}/edit`,
                        icon: <Edit className="h-4 w-4" />
                    }
                ]}
            >
                <div className="grid gap-6 md:grid-cols-2">
                    <ShowPageCard title="Status Information">
                        <InfoGrid
                            items={[
                                { label: "Status", value: getStatusBadge() },
                                { label: "Location", value: tool.location || 'Not specified' },
                                { label: "Calibration Frequency", value: tool.calibration_frequency_days ? `${tool.calibration_frequency_days} days` : 'Not set' },
                                { label: "Department", value: (tool as any).department || 'Not assigned' }
                            ]}
                            columns={1}
                        />
                    </ShowPageCard>

                    <ShowPageCard title="Calibration Schedule">
                        <InfoGrid
                            items={[
                                { 
                                    label: "Last Calibration", 
                                    value: tool.last_calibration_date 
                                        ? new Date(tool.last_calibration_date).toLocaleDateString()
                                        : 'Never',
                                    format: 'date' as const
                                },
                                { 
                                    label: "Next Due", 
                                    value: tool.next_calibration_date 
                                        ? new Date(tool.next_calibration_date).toLocaleDateString()
                                        : 'Not scheduled',
                                    className: tool.next_calibration_date && new Date(tool.next_calibration_date) < new Date() 
                                        ? 'text-red-600 dark:text-red-400 font-semibold' 
                                        : ''
                                },
                                ...(tool.next_calibration_date ? [{
                                    label: "Days Until Due",
                                    value: Math.ceil(
                                        (new Date(tool.next_calibration_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                                    ),
                                    format: 'number' as const
                                }] : [])
                            ]}
                            columns={1}
                        />
                    </ShowPageCard>
                </div>

                <ShowPageCard title="Specifications">
                    <InfoGrid
                        items={[
                            ...(tool.type ? [{
                                label: "Type",
                                value: tool.type.replace('_', ' ')
                            }] : []),
                            ...(tool.range_min && tool.range_max ? [{
                                label: "Measurement Range",
                                value: `${tool.range_min} - ${tool.range_max} ${tool.unit || ''}`
                            }] : []),
                            ...(tool.accuracy ? [{
                                label: "Accuracy",
                                value: tool.accuracy
                            }] : []),
                            ...((tool as any).resolution ? [{
                                label: "Resolution",
                                value: (tool as any).resolution
                            }] : [])
                        ]}
                        columns={2}
                    />
                </ShowPageCard>

                <ShowPageCard title="Calibration History">
                    <HistoryList
                        items={historyItems}
                        emptyMessage="No calibration history available for this tool."
                    />
                </ShowPageCard>

                {tool.notes && (
                    <ShowPageCard title="Notes">
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="whitespace-pre-wrap dark:text-gray-300">{tool.notes}</p>
                        </div>
                    </ShowPageCard>
                )}
            </ShowPageLayout>
        </AppLayout>
    );
}