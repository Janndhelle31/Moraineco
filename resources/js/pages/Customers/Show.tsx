import { Head, Link } from '@inertiajs/react';
import { PageProps, Customer, Vehicle } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
    ArrowLeft, 
    Edit, 
    Phone, 
    Mail, 
    MapPin, 
    Building, 
    Car,
    FileText,
    Calendar 
} from 'lucide-react';

interface CustomersShowProps extends PageProps {
    customer: Customer & { vehicles: Vehicle[] };
}

export default function CustomersShow({ customer }: CustomersShowProps) {
    return (
        <AppLayout>
            <Head title={`Customer - ${customer.name}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/customers">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <h2 className="text-3xl font-bold tracking-tight">{customer.name}</h2>
                    </div>
                    <Button asChild>
                        <Link href={`/customers/${customer.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Customer
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex items-center text-sm">
                                <Mail className="mr-2 h-4 w-4" />
                                {customer.email || 'No email provided'}
                            </div>
                            <div className="flex items-center text-sm">
                                <Phone className="mr-2 h-4 w-4" />
                                {customer.phone || 'No phone provided'}
                            </div>
                            {customer.company && (
                                <div className="flex items-center text-sm">
                                    <Building className="mr-2 h-4 w-4" />
                                    {customer.company}
                                </div>
                            )}
                            <div className="flex items-center text-sm">
                                <MapPin className="mr-2 h-4 w-4" />
                                {[
                                    customer.address,
                                    customer.city,
                                    customer.state,
                                    customer.postal_code,
                                    customer.country
                                ].filter(Boolean).join(', ') || 'No address provided'}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Statistics</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-sm text-muted-foreground">Total Vehicles:</span>
                                    <span className="font-bold">{customer.vehicles?.length || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-muted-foreground">Calibration Jobs:</span>
                                    <span className="font-bold">0</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-muted-foreground">Customer Since:</span>
                                    <span className="font-bold">
                                        {new Date(customer.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button className="w-full justify-start" variant="outline" asChild>
                                <Link href={`/vehicles/create?customer_id=${customer.id}`}>
                                    <Car className="mr-2 h-4 w-4" />
                                    Add Vehicle
                                </Link>
                            </Button>
                            <Button className="w-full justify-start" variant="outline" asChild>
                                <Link href={`/calibration/jobs/create?customer_id=${customer.id}`}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    New Calibration Job
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <Tabs defaultValue="vehicles" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
                        <TabsTrigger value="jobs">Calibration Jobs</TabsTrigger>
                        <TabsTrigger value="history">History</TabsTrigger>
                    </TabsList>

                    <TabsContent value="vehicles">
                        <Card>
                            <CardHeader>
                                <CardTitle>Vehicles</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {customer.vehicles?.length > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2">
                                        {customer.vehicles.map((vehicle) => (
                                            <Card key={vehicle.id}>
                                                <CardContent className="p-4">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="font-bold">
                                                                {vehicle.year} {vehicle.make} {vehicle.model}
                                                            </h3>
                                                            <p className="text-sm text-muted-foreground">
                                                                License: {vehicle.license_plate}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                VIN: {vehicle.vin}
                                                            </p>
                                                        </div>
                                                        <Button variant="ghost" size="sm" asChild>
                                                            <Link href={`/vehicles/${vehicle.id}`}>
                                                                View
                                                            </Link>
                                                        </Button>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted-foreground">No vehicles registered yet.</p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="jobs">
                        <Card>
                            <CardHeader>
                                <CardTitle>Calibration Jobs</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">No calibration jobs yet.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="history">
                        <Card>
                            <CardHeader>
                                <CardTitle>Activity History</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">No recent activity.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}