import { Head, Link, router } from '@inertiajs/react';
import { PageProps, CalibrationJob, Tool, User, Customer, Vehicle } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Calendar,
    Wrench,
    User as UserIcon,
    CheckCircle,
    Clock,
    AlertTriangle,
    Download,
    FileText,
    Receipt,
    Printer,
    DollarSign,
    Mail,
    Info
} from 'lucide-react';
import { SetStateAction, useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    ShowPageLayout,
    ShowPageCard,
    InfoGrid,
    StatusBanner
} from '@/components/layouts/show';

// Import modals
import { PaymentModal } from '@/components/calibration/payment-modal';
import { PaymentSuccessModal } from '@/components/calibration/payment-success-modal';

interface CalibrationJobsShowProps extends PageProps {
    job: CalibrationJob & {
        tool: Tool;
        technician: User;
        customer?: Customer;
        vehicle?: Vehicle;
        receipt?: {
            id: number;
            receipt_number: string;
            total: number;
            status: string;
        };
    };
}

export default function CalibrationJobsShow({ job }: CalibrationJobsShowProps) {
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [generatedReceipt, setGeneratedReceipt] = useState(null);

    const getStatusBadge = () => {
        switch (job.status) {
            case 'pending':
                return <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">Pending</Badge>;
            case 'in_progress':
                return <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">In Progress</Badge>;
            case 'completed':
                return <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Completed</Badge>;
            case 'cancelled':
                return <Badge variant="outline" className="bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400">Cancelled</Badge>;
            case 'failed':
                return <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">Failed</Badge>;
            default:
                return <Badge>{job.status}</Badge>;
        }
    };

    const handleComplete = () => {
        router.visit(`/calibration/jobs/${job.id}/edit`, {
            method: 'get'
        });
    };

    const handleDownloadCertificate = () => {
        router.get(`/calibration/jobs/${job.id}/certificate`);
    };

    const handleViewReceipt = () => {
        router.get(`/receipts/${job.receipt?.id}`);
    };

    const handlePrintReceipt = () => {
        router.get(`/receipts/${job.receipt?.id}/print`);
    };

    const handleDownloadReceipt = () => {
        router.get(`/receipts/${job.receipt?.id}/pdf`);
    };

    const handleEmailReceipt = () => {
        router.get(`/receipts/${job.receipt?.id}/email`);
    };

    const handlePaymentSuccess = (receipt: SetStateAction<null>) => {
        setShowPaymentModal(false);
        setGeneratedReceipt(receipt);
        setShowSuccessModal(true);
    };

    const handleSuccessModalClose = () => {
        setShowSuccessModal(false);
        router.reload();
    };

    // Format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    // Prepare status banners
    const statusBanners: React.ReactNode[] = [];
    
    if (job.status === 'pending') {
        statusBanners.push(
            <StatusBanner
                key="pending"
                type="warning"
                message="This calibration job is pending and needs to be completed."
                actions={[
                    {
                        label: 'Complete Job',
                        onClick: handleComplete
                    }
                ]}
            />
        );
    }
    
    if (job.status === 'completed' && !job.receipt) {
        statusBanners.push(
            <StatusBanner
                key="payment-needed"
                type="info"
                message="This job is completed but payment has not been processed yet."
                actions={[
                    {
                        label: 'Process Payment',
                        onClick: () => setShowPaymentModal(true)
                    }
                ]}
            />
        );
    }
    
    if (job.status === 'failed') {
        statusBanners.push(
            <StatusBanner
                key="failed"
                type="error"
                message="This calibration job failed. Please review the readings and reschedule if necessary."
            />
        );
    }

    // Prepare tool information
    const toolInfo = [
        { label: "Tool Name", value: job.tool.name },
        { label: "Manufacturer", value: job.tool.manufacturer },
        { label: "Model", value: job.tool.model },
        { label: "Serial Number", value: job.tool.serial_number, copyable: true }
    ];

    // Prepare date information
    const dateInfo = [
        { label: "Calibration Date", value: new Date(job.calibration_date).toLocaleDateString() },
        { label: "Due Date", value: new Date(job.due_date).toLocaleDateString() },
        ...(job.completed_date ? [{ label: "Completed Date", value: new Date(job.completed_date).toLocaleDateString() }] : [])
    ];

    // Prepare actions
    const actions = [];
    
    if (job.status === 'pending') {
        actions.push({
            label: "Complete Job",
            onClick: handleComplete,
            icon: <CheckCircle className="h-4 w-4" />,
            variant: "default" as const
        });
    }
    
    if (job.status === 'completed' && !job.receipt) {
        actions.push({
            label: "Process Payment",
            onClick: () => setShowPaymentModal(true),
            icon: <DollarSign className="h-4 w-4" />,
            variant: "default" as const
        });
    }
    
    if (job.certificate_number) {
        actions.push({
            label: "Download Certificate",
            onClick: handleDownloadCertificate,
            icon: <Download className="h-4 w-4" />,
            variant: "outline" as const
        });
    }

    return (
        <AppLayout>
            <Head title={`Job #${job.job_number}`} />

            <ShowPageLayout
                title={`Job #${job.job_number}`}
                subtitle={
                    <div className="flex items-center gap-2 flex-wrap">
                        {getStatusBadge()}
                        {job.certificate_number && (
                            <Badge variant="outline" className="bg-green-100 dark:bg-green-900/30 dark:text-green-400">
                                Certificate: {job.certificate_number}
                            </Badge>
                        )}
                        {job.receipt && (
                            <Badge variant="outline" className="bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400">
                                Receipt: {job.receipt.receipt_number}
                            </Badge>
                        )}
                    </div>
                }
                backUrl="/calibration/jobs"
                statusBanners={statusBanners}
                actions={actions}
            >
                {/* Receipt Summary Card */}
                {job.receipt && (
                    <Card className="border-l-4 border-l-purple-500 dark:bg-gray-800 dark:border-gray-700">
                        <CardContent className="py-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <Receipt className="h-8 w-8 text-purple-500" />
                                    <div>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">Receipt #{job.receipt.receipt_number}</p>
                                        <p className="font-semibold dark:text-gray-100">Total: {formatCurrency(job.receipt.total)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="bg-green-100 dark:bg-green-900/30 dark:text-green-400">
                                        {job.receipt.status}
                                    </Badge>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="sm">
                                                <Receipt className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-56">
                                            <DropdownMenuLabel>Receipt Actions</DropdownMenuLabel>
                                            <DropdownMenuItem onClick={handleViewReceipt}>
                                                <Receipt className="mr-2 h-4 w-4" />
                                                View Receipt
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={handlePrintReceipt}>
                                                <Printer className="mr-2 h-4 w-4" />
                                                Print Receipt
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={handleDownloadReceipt}>
                                                <Download className="mr-2 h-4 w-4" />
                                                Download PDF
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={handleEmailReceipt}>
                                                <Mail className="mr-2 h-4 w-4" />
                                                Email Receipt
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Main Information Grid */}
                <div className="grid gap-6 md:grid-cols-3">
                    <ShowPageCard title="Tool Information">
                        <InfoGrid
                            items={toolInfo}
                            columns={1}
                        />
                        <div className="mt-4">
                            <Button variant="outline" size="sm" asChild className="w-full">
                                <Link href={`/tools/${job.tool.id}`}>
                                    <Wrench className="mr-2 h-4 w-4" />
                                    View Tool Details
                                </Link>
                            </Button>
                        </div>
                    </ShowPageCard>

                    <ShowPageCard title="Technician">
                        <div className="flex items-center space-x-3">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <UserIcon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium dark:text-gray-100">{job.technician.name}</p>
                                <p className="text-sm text-muted-foreground dark:text-gray-400">
                                    {job.technician.email}
                                </p>
                            </div>
                        </div>
                    </ShowPageCard>

                    <ShowPageCard title="Dates">
                        <InfoGrid
                            items={dateInfo}
                            columns={1}
                        />
                    </ShowPageCard>
                </div>

                {/* Customer & Vehicle Information */}
                {(job.customer || job.vehicle) && (
                    <div className="grid gap-6 md:grid-cols-2">
                        {job.customer && (
                            <ShowPageCard title="Customer Information">
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">Name</p>
                                        <Link href={`/customers/${job.customer.id}`} className="font-medium hover:underline dark:text-gray-100">
                                            {job.customer.name}
                                        </Link>
                                    </div>
                                    {job.customer.email && (
                                        <div>
                                            <p className="text-sm text-muted-foreground dark:text-gray-400">Email</p>
                                            <p className="dark:text-gray-300">{job.customer.email}</p>
                                        </div>
                                    )}
                                    {job.customer.phone && (
                                        <div>
                                            <p className="text-sm text-muted-foreground dark:text-gray-400">Phone</p>
                                            <p className="dark:text-gray-300">{job.customer.phone}</p>
                                        </div>
                                    )}
                                    <Button variant="outline" size="sm" asChild className="mt-2">
                                        <Link href={`/customers/${job.customer.id}`}>
                                            View Full Profile
                                        </Link>
                                    </Button>
                                </div>
                            </ShowPageCard>
                        )}

                        {job.vehicle && (
                            <ShowPageCard title="Vehicle Information">
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">Vehicle</p>
                                        <Link href={`/vehicles/${job.vehicle.id}`} className="font-medium hover:underline dark:text-gray-100">
                                            {job.vehicle.year} {job.vehicle.make} {job.vehicle.model}
                                        </Link>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">License Plate</p>
                                        <p className="dark:text-gray-300">{job.vehicle.license_plate}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">VIN</p>
                                        <p className="text-xs font-mono dark:text-gray-300">{job.vehicle.vin}</p>
                                    </div>
                                    <Button variant="outline" size="sm" asChild className="mt-2">
                                        <Link href={`/vehicles/${job.vehicle.id}`}>
                                            View Vehicle Details
                                        </Link>
                                    </Button>
                                </div>
                            </ShowPageCard>
                        )}
                    </div>
                )}

                {/* Readings */}
                {(job.as_found_readings || job.as_left_readings) && (
                    <div className="grid gap-6 md:grid-cols-2">
                        {job.as_found_readings && (
                            <ShowPageCard title="As Found Readings">
                                <pre className="text-sm bg-gray-50 dark:bg-gray-900 p-4 rounded overflow-auto max-h-64 dark:text-gray-300">
                                    {JSON.stringify(job.as_found_readings, null, 2)}
                                </pre>
                            </ShowPageCard>
                        )}
                        {job.as_left_readings && (
                            <ShowPageCard title="As Left Readings">
                                <pre className="text-sm bg-gray-50 dark:bg-gray-900 p-4 rounded overflow-auto max-h-64 dark:text-gray-300">
                                    {JSON.stringify(job.as_left_readings, null, 2)}
                                </pre>
                            </ShowPageCard>
                        )}
                    </div>
                )}

                {/* Result */}
                {job.is_within_tolerance !== null && (
                    <ShowPageCard title="Calibration Result">
                        <div className="flex items-center space-x-3">
                            {job.is_within_tolerance ? (
                                <>
                                    <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
                                        <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-xl font-bold text-green-600 dark:text-green-400">Pass</p>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">Within Tolerance</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-full">
                                        <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
                                    </div>
                                    <div>
                                        <p className="text-xl font-bold text-red-600 dark:text-red-400">Fail</p>
                                        <p className="text-sm text-muted-foreground dark:text-gray-400">Out of Tolerance</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </ShowPageCard>
                )}

                {/* Notes */}
                {job.notes && (
                    <ShowPageCard title="Notes">
                        <p className="whitespace-pre-wrap dark:text-gray-300">{job.notes}</p>
                    </ShowPageCard>
                )}
            </ShowPageLayout>

            {/* Payment Modal */}
            {showPaymentModal && (
                <PaymentModal
                    job={job}
                    onClose={() => setShowPaymentModal(false)}
                    onSuccess={handlePaymentSuccess}
                />
            )}

            {/* Success Modal */}
            {showSuccessModal && generatedReceipt && (
                <PaymentSuccessModal
                    receipt={generatedReceipt}
                    onClose={handleSuccessModalClose}
                />
            )}
        </AppLayout>
    );
}