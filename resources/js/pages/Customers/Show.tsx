import { Head, Link } from '@inertiajs/react';
import { PageProps, Customer, Vehicle, CalibrationJob } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
    Edit, 
    Phone, 
    Mail, 
    MapPin, 
    Building, 
    Car,
    FileText,
    Calendar,
    User,
    Briefcase,
    Clock,
    TrendingUp
} from 'lucide-react';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner,
    HistoryList
} from '@/components/layouts/show';

interface CustomersShowProps extends PageProps {
    customer: Customer & { 
        vehicles: Vehicle[];
        calibrationJobs?: (CalibrationJob & { 
            vehicle?: Vehicle;
            technician?: { name: string };
        })[];
        created_at: string;
    };
}

export default function CustomersShow({ customer }: CustomersShowProps) {
    // Calculate statistics
    const totalVehicles = customer.vehicles?.length || 0;
    const totalJobs = customer.calibrationJobs?.length || 0;
    const completedJobs = customer.calibrationJobs?.filter(job => job.status === 'completed').length || 0;
    const customerSince = new Date(customer.created_at).toLocaleDateString();

    // Prepare vehicles for display in a grid format
    const vehicleItems = (customer.vehicles || []).map((vehicle) => ({
        id: vehicle.id,
        title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
        subtitle: `License: ${vehicle.license_plate}`,
        metadata: `VIN: ${vehicle.vin}`,
        icon: <Car className="h-5 w-5 text-blue-500" />,
        viewUrl: `/vehicles/${vehicle.id}`,
        status: vehicle.status || 'active',
        statusColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
    }));

    // Prepare calibration jobs for HistoryList
    const jobItems = (customer.calibrationJobs || []).map((job) => ({
        id: job.id,
        title: `Job #${job.job_number || job.id}`,
        subtitle: `${job.type || 'Calibration'} • ${job.vehicle?.make} ${job.vehicle?.model} (${job.vehicle?.year})`,
        date: new Date(job.created_at).toLocaleDateString(),
        metadata: job.technician?.name && `Technician: ${job.technician.name}`,
        status: job.status,
        icon: job.status === 'completed' ? 
            <TrendingUp className="h-5 w-5 text-green-500" /> :
            <Clock className="h-5 w-5 text-yellow-500" />,
        viewUrl: `/calibration-jobs/${job.id}`
    }));

    // Prepare contact information
    const contactInfo = [
        { label: "Email", value: customer.email || 'No email provided', copyable: !!customer.email },
        { label: "Phone", value: customer.phone || 'No phone provided', copyable: !!customer.phone },
        ...(customer.company ? [{ label: "Company", value: customer.company }] : []),
        { 
            label: "Address", 
            value: [
                customer.address,
                customer.city,
                customer.state,
                customer.postal_code,
                customer.country
            ].filter(Boolean).join(', ') || 'No address provided'
        }
    ];

    // Check if customer has no vehicles
    const hasNoVehicles = totalVehicles === 0;
    const hasNoJobs = totalJobs === 0;

    // Prepare status banners
    const statusBanners: React.ReactNode[] = [];
    
    if (hasNoVehicles) {
        statusBanners.push(
            <StatusBanner
                key="no-vehicles"
                type="info"
                message="This customer doesn't have any registered vehicles yet. Add a vehicle to get started."
                actions={[
                    {
                        label: 'Add Vehicle',
                        onClick: () => {
                            window.location.href = `/vehicles/create?customer_id=${customer.id}`;
                        }
                    }
                ]}
            />
        );
    }

    return (
        <AppLayout>
            <Head title={`${customer.name} - Customer`} />

            <ShowPageLayout
                title={customer.name}
                subtitle={customer.company ? `${customer.company}` : 'Individual Customer'}
                backUrl="/customers"
                statusBanners={statusBanners}
                actions={[
                    {
                        label: "Edit Customer",
                        href: `/customers/${customer.id}/edit`,
                        icon: <Edit className="h-4 w-4" />
                    }
                ]}
            >
                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <ShowPageCard title="Total Vehicles">
                        <div className="text-3xl font-bold dark:text-gray-100">{totalVehicles}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Registered vehicles
                        </p>
                    </ShowPageCard>

                    <ShowPageCard title="Total Jobs">
                        <div className="text-3xl font-bold dark:text-gray-100">{totalJobs}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Calibration jobs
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

                    <ShowPageCard title="Customer Since">
                        <div className="text-xl font-bold dark:text-gray-100">{customerSince}</div>
                        <p className="text-sm text-muted-foreground dark:text-gray-400 mt-1">
                            Active customer
                        </p>
                    </ShowPageCard>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Contact Information Card */}
                    <ShowPageCard title="Contact Information">
                        <div className="space-y-4">
                            <InfoGrid
                                items={contactInfo}
                                columns={1}
                            />
                        </div>
                    </ShowPageCard>

                    {/* Quick Actions Card */}
                    <ShowPageCard title="Quick Actions">
                        <div className="space-y-3">
                            <Button className="w-full justify-start" variant="outline" asChild>
                                <Link href={`/vehicles/create?customer_id=${customer.id}`}>
                                    <Car className="mr-2 h-4 w-4" />
                                    Add Vehicle
                                </Link>
                            </Button>
                            <Button className="w-full justify-start" variant="outline" asChild>
                                <Link href={`/calibration-jobs/create?customer_id=${customer.id}`}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    New Calibration Job
                                </Link>
                            </Button>
                            {customer.email && (
                                <Button className="w-full justify-start" variant="outline" asChild>
                                    <a href={`mailto:${customer.email}`}>
                                        <Mail className="mr-2 h-4 w-4" />
                                        Send Email
                                    </a>
                                </Button>
                            )}
                            {customer.phone && (
                                <Button className="w-full justify-start" variant="outline" asChild>
                                    <a href={`tel:${customer.phone}`}>
                                        <Phone className="mr-2 h-4 w-4" />
                                        Call Customer
                                    </a>
                                </Button>
                            )}
                        </div>
                    </ShowPageCard>

                    {/* Additional Info Card */}
                    <ShowPageCard title="Customer Information">
                        <InfoGrid
                            items={[
                                { label: "Type", value: customer.company ? 'Business' : 'Individual' },
                                ...(customer.tax_id ? [{ label: "Tax ID", value: customer.tax_id, copyable: true }] : []),
                                { label: "Status", value: (
                                    <Badge variant="success" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                        Active
                                    </Badge>
                                ) }
                            ]}
                            columns={1}
                        />
                    </ShowPageCard>
                </div>

                {/* Tabs for additional information */}
                <div className="space-y-4">
                    <Tabs defaultValue="vehicles" className="space-y-4">
                        <TabsList className="dark:bg-gray-800">
                            <TabsTrigger value="vehicles" className="dark:data-[state=active]:bg-gray-700">
                                <Car className="mr-2 h-4 w-4" />
                                Vehicles ({totalVehicles})
                            </TabsTrigger>
                            <TabsTrigger value="jobs" className="dark:data-[state=active]:bg-gray-700">
                                <FileText className="mr-2 h-4 w-4" />
                                Calibration Jobs ({totalJobs})
                            </TabsTrigger>
                            <TabsTrigger value="history" className="dark:data-[state=active]:bg-gray-700">
                                <Clock className="mr-2 h-4 w-4" />
                                Activity History
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="vehicles">
                            <ShowPageCard 
                                title="Registered Vehicles"
                                headerAction={
                                    totalVehicles > 0 && (
                                        <Badge variant="outline" className="dark:border-gray-600">
                                            {totalVehicles} Vehicle{totalVehicles !== 1 ? 's' : ''}
                                        </Badge>
                                    )
                                }
                            >
                                {totalVehicles > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">
                                        {vehicleItems.map((vehicle) => (
                                            <Card key={vehicle.id} className="dark:bg-gray-800 dark:border-gray-700 hover:shadow-md transition-shadow">
                                                <CardContent className="p-4">
                                                    <div className="flex justify-between items-start">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                {vehicle.icon}
                                                                <h3 className="font-bold dark:text-gray-100">
                                                                    {vehicle.title}
                                                                </h3>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground dark:text-gray-400">
                                                                {vehicle.subtitle}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground dark:text-gray-500 mt-1">
                                                                {vehicle.metadata}
                                                            </p>
                                                            <div className="mt-2">
                                                                <Badge variant="outline" className="dark:border-gray-600">
                                                                    {vehicle.status}
                                                                </Badge>
                                                            </div>
                                                        </div>
                                                        <Button variant="ghost" size="sm" asChild>
                                                            <Link href={vehicle.viewUrl}>
                                                                View Details
                                                            </Link>
                                                        </Button>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                        <h3 className="text-lg font-medium mb-2 dark:text-gray-200">No vehicles registered</h3>
                                        <p className="text-muted-foreground dark:text-gray-400 mb-6">
                                            This customer hasn't added any vehicles yet.
                                        </p>
                                        <Button asChild>
                                            <Link href={`/vehicles/create?customer_id=${customer.id}`}>
                                                <Car className="mr-2 h-4 w-4" />
                                                Add First Vehicle
                                            </Link>
                                        </Button>
                                    </div>
                                )}
                            </ShowPageCard>
                        </TabsContent>

                        <TabsContent value="jobs">
                            <ShowPageCard 
                                title="Calibration Jobs"
                                headerAction={
                                    totalJobs > 0 && (
                                        <Badge variant="outline" className="dark:border-gray-600">
                                            {totalJobs} Job{totalJobs !== 1 ? 's' : ''}
                                        </Badge>
                                    )
                                }
                            >
                                <HistoryList
                                    items={jobItems}
                                    emptyMessage="No calibration jobs found for this customer."
                                    emptyIcon={<FileText className="h-12 w-12 text-muted-foreground" />}
                                />
                                
                                {hasNoJobs && (
                                    <div className="mt-6 text-center">
                                        <Button asChild>
                                            <Link href={`/calibration-jobs/create?customer_id=${customer.id}`}>
                                                <FileText className="mr-2 h-4 w-4" />
                                                Create First Job
                                            </Link>
                                        </Button>
                                    </div>
                                )}
                            </ShowPageCard>
                        </TabsContent>

                        <TabsContent value="history">
                            <ShowPageCard title="Recent Activity">
                                <div className="space-y-4">
                                    {customer.calibrationJobs && customer.calibrationJobs.length > 0 ? (
                                        <div className="space-y-3">
                                            {customer.calibrationJobs.slice(0, 10).map((job) => (
                                                <div key={job.id} className="flex items-start gap-3 p-3 border rounded-lg dark:border-gray-700">
                                                    <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                                                    <div className="flex-1">
                                                        <p className="text-sm font-medium dark:text-gray-200">
                                                            Job #{job.job_number || job.id} - {job.status.replace('_', ' ')}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground dark:text-gray-400">
                                                            {new Date(job.created_at).toLocaleString()}
                                                        </p>
                                                        {job.notes && (
                                                            <p className="text-xs text-muted-foreground dark:text-gray-400 mt-1">
                                                                {job.notes}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link href={`/calibration-jobs/${job.id}`}>
                                                            View
                                                        </Link>
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-muted-foreground dark:text-gray-400 text-center py-8">
                                            No recent activity to display.
                                        </p>
                                    )}
                                </div>
                            </ShowPageCard>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Notes Section */}
                {customer.notes && (
                    <ShowPageCard title="Notes">
                        <p className="whitespace-pre-wrap dark:text-gray-300">{customer.notes}</p>
                    </ShowPageCard>
                )}
            </ShowPageLayout>
        </AppLayout>
    );
}