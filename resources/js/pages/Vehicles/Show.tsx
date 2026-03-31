import { Head, Link, router } from '@inertiajs/react';
import { PageProps, Vehicle, Customer, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
    Edit, 
    Calendar, 
    User,
    Car,
    Wrench,
    FileText,
    Mail,
    Phone,
    MapPin,
    ClipboardList,
    History,
    AlertTriangle,
    CheckCircle,
    Clock
} from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner,
    HistoryList
} from '@/components/layouts/show';

interface VehiclesShowProps extends PageProps {
    vehicle: Vehicle & {
        customer?: Customer;
        calibrationJobs: (CalibrationJob & { 
            technician?: { name: string } 
        })[];
    };
}

export default function VehiclesShow({ vehicle }: VehiclesShowProps) {
    const handleScheduleCalibration = () => {
        router.visit(`/calibration-jobs/create?vehicle_id=${vehicle.id}`);
    };

    const getJobStatusBadge = (status: string) => {
        const variants: Record<string, { variant: 'default' | 'destructive' | 'outline' | 'secondary', className?: string }> = {
            completed: { variant: 'default', className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
            in_progress: { variant: 'secondary', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
            pending: { variant: 'outline', className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
            cancelled: { variant: 'destructive' }
        };
        
        const config = variants[status] || { variant: 'outline' };
        
        return (
            <Badge variant={config.variant} className={config.className}>
                {status.replace('_', ' ')}
            </Badge>
        );
    };

    const getJobIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'in_progress':
                return <Clock className="h-5 w-5 text-blue-500" />;
            case 'pending':
                return <Clock className="h-5 w-5 text-yellow-500" />;
            case 'cancelled':
                return <AlertTriangle className="h-5 w-5 text-red-500" />;
            default:
                return <Wrench className="h-5 w-5 text-muted-foreground" />;
        }
    };

    // Calculate statistics
    const totalJobs = vehicle.calibrationJobs?.length || 0;
    const completedJobs = vehicle.calibrationJobs?.filter(job => job.status === 'completed').length || 0;
    const pendingJobs = vehicle.calibrationJobs?.filter(job => job.status === 'pending').length || 0;
    const lastService = vehicle.calibrationJobs?.[0]?.created_at 
        ? new Date(vehicle.calibrationJobs[0].created_at).toLocaleDateString()
        : 'Never';

    // Check for overdue or upcoming calibrations
    const hasOverdueJobs = vehicle.calibrationJobs?.some(job => 
        job.status === 'pending' && job.scheduled_date && new Date(job.scheduled_date) < new Date()
    );

    // Prepare status banners
    const statusBanners: React.ReactNode[] = [];
    
    if (hasOverdueJobs) {
        statusBanners.push(
            <StatusBanner
                key="overdue"
                type="error"
                message="This vehicle has overdue calibration jobs that need attention."
                actions={[
                    {
                        label: 'View Jobs',
                        onClick: () => {
                            // Scroll to calibration history section
                            document.getElementById('calibration-history')?.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                ]}
            />
        );
    }

    if (pendingJobs > 0 && !hasOverdueJobs) {
        statusBanners.push(
            <StatusBanner
                key="pending"
                type="warning"
                message={`This vehicle has ${pendingJobs} pending calibration job${pendingJobs > 1 ? 's' : ''} scheduled.`}
            />
        );
    }

    // Prepare calibration history for HistoryList
    const historyItems = (vehicle.calibrationJobs || []).map((job) => ({
        id: job.id,
        icon: getJobIcon(job.status),
        title: `Job #${job.job_number || job.id}`,
        subtitle: `${job.type || 'Calibration'} • Technician: ${job.technician?.name || 'Unassigned'}`,
        date: new Date(job.created_at).toLocaleDateString(),
        metadata: job.certificate_number && `Certificate: ${job.certificate_number}`,
        status: job.status,
        statusColor: job.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                    job.status === 'in_progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                    job.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
        viewUrl: `/calibration-jobs/${job.id}`
    }));

    // Prepare vehicle specifications for InfoGrid
    const vehicleSpecs = [
        { label: "Make", value: vehicle.make },
        { label: "Model", value: vehicle.model },
        { label: "Year", value: vehicle.year },
        { label: "License Plate", value: vehicle.license_plate, copyable: true },
        { label: "VIN", value: vehicle.vin, copyable: true },
        ...(vehicle.engine_type ? [{ label: "Engine", value: vehicle.engine_type }] : []),
        ...(vehicle.transmission ? [{ label: "Transmission", value: vehicle.transmission }] : []),
        ...(vehicle.color ? [{ label: "Color", value: vehicle.color }] : []),
        ...(vehicle.mileage ? [{ label: "Mileage", value: `${vehicle.mileage.toLocaleString()} miles` }] : [])
    ];

    return (
        <AppLayout>
            <Head title={`${vehicle.make} ${vehicle.model}`} />

            <ShowPageLayout
                title={`${vehicle.make} ${vehicle.model}`}
                subtitle={`${vehicle.year} • ${vehicle.license_plate} • VIN: ${vehicle.vin}`}
                backUrl="/vehicles"
                statusBanners={statusBanners}
                actions={[
                    {
                        label: "Schedule Calibration",
                        onClick: handleScheduleCalibration,
                        icon: <Calendar className="h-4 w-4" />,
                        variant: "outline"
                    },
                    {
                        label: "Edit Vehicle",
                        href: `/vehicles/${vehicle.id}/edit`,
                        icon: <Edit className="h-4 w-4" />
                    }
                ]}
            >
                {/* Vehicle Stats Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <ShowPageCard title="Total Jobs">
                        <div className="text-3xl font-bold dark:text-gray-100">{totalJobs}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Lifetime calibration jobs
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Completed Jobs">
                        <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                            {completedJobs}
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Successfully completed
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Pending Jobs">
                        <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                            {pendingJobs}
                        </div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Awaiting completion
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Last Service">
                        <div className="text-xl font-bold dark:text-gray-100">{lastService}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Most recent calibration
                        </p>
                    </ShowPageCard>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Vehicle Details Card */}
                    <ShowPageCard title="Vehicle Details" className="md:col-span-2">
                        <InfoGrid
                            items={vehicleSpecs}
                            columns={2}
                        />
                    </ShowPageCard>

                    {/* Owner Information Card */}
                    <ShowPageCard title="Owner Information">
                        {vehicle.customer ? (
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-lg dark:text-gray-100">
                                        {vehicle.customer.name}
                                    </h3>
                                    {vehicle.customer.company && (
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">
                                            {vehicle.customer.company}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    {vehicle.customer.email && (
                                        <div className="flex items-center text-sm">
                                            <Mail className="mr-2 h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <a href={`mailto:${vehicle.customer.email}`} className="hover:underline dark:text-gray-300">
                                                {vehicle.customer.email}
                                            </a>
                                        </div>
                                    )}
                                    
                                    {vehicle.customer.phone && (
                                        <div className="flex items-center text-sm">
                                            <Phone className="mr-2 h-4 w-4 text-muted-foreground flex-shrink-0" />
                                            <a href={`tel:${vehicle.customer.phone}`} className="hover:underline dark:text-gray-300">
                                                {vehicle.customer.phone}
                                            </a>
                                        </div>
                                    )}
                                    
                                    {vehicle.customer.address && (
                                        <div className="flex text-sm">
                                            <MapPin className="mr-2 h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                                            <span className="dark:text-gray-300">
                                                {vehicle.customer.address}
                                                {vehicle.customer.city && <><br />{vehicle.customer.city}</>}
                                                {vehicle.customer.state && <>, {vehicle.customer.state}</>}
                                                {vehicle.customer.postal_code && <> {vehicle.customer.postal_code}</>}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <Button variant="outline" className="w-full" asChild>
                                    <Link href={`/customers/${vehicle.customer.id}`}>
                                        <User className="mr-2 h-4 w-4" />
                                        View Full Profile
                                    </Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="text-center py-6">
                                <User className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                                <p className="text-muted-foreground dark:text-gray-400 mb-4">No owner assigned</p>
                                <Button variant="outline" asChild>
                                    <Link href={`/vehicles/${vehicle.id}/edit`}>
                                        Assign Owner
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </ShowPageCard>
                </div>

                {/* Calibration History */}
                <div id="calibration-history">
                    <ShowPageCard 
                        title="Calibration History"
                        headerAction={
                            totalJobs > 0 && (
                                <Badge variant="outline" className="dark:border-gray-600">
                                    {totalJobs} Job{totalJobs !== 1 ? 's' : ''}
                                </Badge>
                            )
                        }
                    >
                        <HistoryList
                            items={historyItems}
                            emptyMessage="No calibration history available for this vehicle."
                            emptyIcon={<ClipboardList className="h-12 w-12 text-muted-foreground" />}
                        />
                        
                        {totalJobs === 0 && (
                            <div className="mt-6 text-center">
                                <Button onClick={handleScheduleCalibration}>
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Schedule First Calibration
                                </Button>
                            </div>
                        )}
                    </ShowPageCard>
                </div>

                {/* Notes */}
                {vehicle.notes && (
                    <ShowPageCard title="Notes">
                        <p className="whitespace-pre-wrap dark:text-gray-300">{vehicle.notes}</p>
                    </ShowPageCard>
                )}
            </ShowPageLayout>
        </AppLayout>
    );
}