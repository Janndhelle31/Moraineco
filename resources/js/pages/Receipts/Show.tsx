import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Receipt,
    Printer,
    Download,
    Mail,
    Share2,
    ArrowLeft,
    CheckCircle2,
    Clock,
    Package,
    Wrench,
    User,
    Car,
    Calendar,
    DollarSign,
    CreditCard,
    Building2,
    Hash,
    FileText,
    Percent,
    Truck,
    XCircle,
    AlertCircle,
    Copy
} from 'lucide-react';
import { useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ReceiptItem {
    id: number;
    type: 'part' | 'service' | 'labor' | 'fee';
    description: string;
    sku?: string;
    quantity: number;
    unit_price: number;
    discount?: number;
    tax_rate?: number;
    total: number;
}

interface Props extends PageProps {
    receipt: {
        id: string | number;
        receipt_number: string;
        type: 'sale' | 'service' | 'job' | 'estimate';
        status: 'draft' | 'pending' | 'completed' | 'paid' | 'cancelled' | 'refunded';
        created_at: string;
        updated_at: string;
        paid_at?: string;
        due_date?: string;
        
        customer: {
            id: number;
            name: string;
            email: string;
            phone: string;
            company?: string;
            address?: string;
            city?: string;
            state?: string;
            zip?: string;
            tax_id?: string;
        };
        
        vehicle?: {
            id: number;
            make: string;
            model: string;
            year: number;
            license_plate: string;
            vin: string;
        };
        
        job?: {
            id: number;
            job_number: string;
            description: string;
            technician?: string;
            completed_at?: string;
        };
        
        items: ReceiptItem[];
        
        payment_method?: 'cash' | 'credit_card' | 'debit_card' | 'bank_transfer' | 'check' | 'other';
        payment_reference?: string;
        payment_notes?: string;
        
        subtotal: number;
        discount_total: number;
        tax_total: number;
        shipping_total?: number;
        total: number;
        amount_paid: number;
        balance_due: number;
        
        notes?: string;
        terms?: string;
        
        business: {
            name: string;
            address: string;
            city: string;
            state: string;
            zip: string;
            phone: string;
            email: string;
            website?: string;
            tax_id?: string;
            logo?: string;
        };
    };
}

const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

const formatTime = (date: string): string => {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
    });
};

const STATUS_CONFIG = {
    draft: {
        label: 'Draft',
        badge: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        icon: Clock,
        iconColor: 'text-slate-500',
    },
    pending: {
        label: 'Pending',
        badge: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
        icon: Clock,
        iconColor: 'text-amber-500',
    },
    completed: {
        label: 'Completed',
        badge: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
        icon: CheckCircle2,
        iconColor: 'text-blue-500',
    },
    paid: {
        label: 'Paid',
        badge: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
        icon: CheckCircle2,
        iconColor: 'text-emerald-500',
    },
    cancelled: {
        label: 'Cancelled',
        badge: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800',
        icon: XCircle,
        iconColor: 'text-rose-500',
    },
    refunded: {
        label: 'Refunded',
        badge: 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800',
        icon: AlertCircle,
        iconColor: 'text-purple-500',
    },
};

type ReceiptStatus = keyof typeof STATUS_CONFIG;

export default function ReceiptShow({ receipt }: Props) {
    const [isPrinting, setIsPrinting] = useState(false);

    const getStatusBadge = (status: ReceiptStatus) => {
        const config = STATUS_CONFIG[status] || STATUS_CONFIG.draft;
        const Icon = config.icon;
        return (
            <Badge variant="outline" className={`${config.badge} flex items-center gap-1.5 px-3 py-1`}>
                <Icon className={`h-3.5 w-3.5 ${config.iconColor}`} />
                {config.label}
            </Badge>
        );
    };

    const handlePrint = () => {
        setIsPrinting(true);
        window.print();
        setTimeout(() => setIsPrinting(false), 500);
    };

    const handleDownload = () => {
        router.get(`/receipts/${receipt.id}/pdf`);
    };

    const handleEmail = () => {
        router.get(`/receipts/${receipt.id}/email`);
    };

    const handleShare = () => {
        navigator.clipboard?.writeText(`${window.location.origin}/receipts/${receipt.id}/public`);
        alert('Link copied to clipboard!');
    };

    const handleDuplicate = () => {
        router.post(`/receipts/${receipt.id}/duplicate`);
    };

    const getBackLink = () => {
        switch (receipt.type) {
            case 'job': return '/calibration/jobs';
            default: return '/receipts';
        }
    };

    return (
        <AppLayout>
            <Head title={`Receipt ${receipt.receipt_number}`} />

            <div className="flex-1 space-y-4 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 print:p-0">
                {/* Header with actions */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href={getBackLink()}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back
                            </Link>
                        </Button>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            {receipt.type === 'sale' ? 'Sales Receipt' : 
                             receipt.type === 'service' ? 'Service Receipt' :
                             receipt.type === 'job' ? 'Job Receipt' : 'Estimate'}
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    <Share2 className="mr-2 h-4 w-4" />
                                    Share
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={handleEmail}>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Email Receipt
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleShare}>
                                    <Share2 className="mr-2 h-4 w-4" />
                                    Copy Link
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    <Copy className="mr-2 h-4 w-4" />
                                    More
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={handleDuplicate}>
                                    <Copy className="mr-2 h-4 w-4" />
                                    Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleDownload}>
                                    <Download className="mr-2 h-4 w-4" />
                                    Download PDF
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button onClick={handlePrint} disabled={isPrinting}>
                            <Printer className="mr-2 h-4 w-4" />
                            {isPrinting ? 'Printing...' : 'Print'}
                        </Button>
                    </div>
                </div>

                {/* Receipt Card - Modified color here */}
                <Card className="max-w-4xl mx-auto bg-gray-50 dark:bg-gray-900 border-slate-200 dark:border-slate-800 print:shadow-none print:border-0 print:bg-white">
                    <CardContent className="p-6 sm:p-8">
                        {/* Receipt Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
                            <div>
                                {receipt.business.logo ? (
                                    <img src={receipt.business.logo} alt={receipt.business.name} className="h-16 mb-2" />
                                ) : (
                                    <div className="flex items-center gap-2 mb-2">
                                        <Receipt className="h-8 w-8 text-primary" />
                                        <span className="text-2xl font-bold text-primary">{receipt.business.name}</span>
                                    </div>
                                )}
                                <div className="text-sm text-muted-foreground space-y-1">
                                    <p>{receipt.business.address}</p>
                                    <p>{receipt.business.city}, {receipt.business.state} {receipt.business.zip}</p>
                                    <p>Phone: {receipt.business.phone}</p>
                                    <p>Email: {receipt.business.email}</p>
                                    {receipt.business.tax_id && <p>Tax ID: {receipt.business.tax_id}</p>}
                                </div>
                            </div>
                            <div className="text-right">
                                <h2 className="text-3xl font-bold text-primary mb-2">
                                    {receipt.type === 'sale' ? 'SALES RECEIPT' : 
                                     receipt.type === 'service' ? 'SERVICE RECEIPT' :
                                     receipt.type === 'job' ? 'JOB RECEIPT' : 'ESTIMATE'}
                                </h2>
                                <div className="space-y-1">
                                    <p className="text-lg font-semibold">#{receipt.receipt_number}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Date: {formatDate(receipt.created_at)} at {formatTime(receipt.created_at)}
                                    </p>
                                    {receipt.paid_at && (
                                        <p className="text-sm text-emerald-600 dark:text-emerald-400">
                                            Paid: {formatDate(receipt.paid_at)} at {formatTime(receipt.paid_at)}
                                        </p>
                                    )}
                                    {receipt.due_date && (
                                        <p className="text-sm text-amber-600 dark:text-amber-400">
                                            Due: {formatDate(receipt.due_date)}
                                        </p>
                                    )}
                                </div>
                                <div className="mt-2 flex justify-end">
                                    {getStatusBadge(receipt.status as ReceiptStatus)}
                                </div>
                            </div>
                        </div>

                        {/* Customer & Vehicle Info */}
                        <div className="grid sm:grid-cols-2 gap-6 mb-8">
                            <div className="space-y-3">
                                <h3 className="font-semibold flex items-center gap-2 border-b dark:border-slate-800 pb-2">
                                    <User className="h-4 w-4" />
                                    Customer Information
                                </h3>
                                <div className="text-sm space-y-2">
                                    <p className="font-medium text-foreground">{receipt.customer.name}</p>
                                    {receipt.customer.company && (
                                        <p className="text-muted-foreground">{receipt.customer.company}</p>
                                    )}
                                    <p className="flex items-center gap-2 text-muted-foreground">
                                        <Mail className="h-3 w-3" /> {receipt.customer.email}
                                    </p>
                                    <p className="flex items-center gap-2 text-muted-foreground">
                                        <Building2 className="h-3 w-3" /> {receipt.customer.phone}
                                    </p>
                                    {receipt.customer.address && (
                                        <p className="text-muted-foreground">
                                            {receipt.customer.address}<br />
                                            {receipt.customer.city}, {receipt.customer.state} {receipt.customer.zip}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-6">
                                {receipt.vehicle && (
                                    <div className="space-y-3">
                                        <h3 className="font-semibold flex items-center gap-2 border-b dark:border-slate-800 pb-2">
                                            <Car className="h-4 w-4" />
                                            Vehicle Information
                                        </h3>
                                        <div className="text-sm space-y-2">
                                            <p className="font-medium text-foreground">
                                                {receipt.vehicle.year} {receipt.vehicle.make} {receipt.vehicle.model}
                                            </p>
                                            <p className="flex items-center gap-2 text-muted-foreground">
                                                <Hash className="h-3 w-3" /> License: {receipt.vehicle.license_plate}
                                            </p>
                                            <p className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                                                VIN: {receipt.vehicle.vin}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {receipt.job && (
                                    <div className="space-y-3">
                                        <h3 className="font-semibold flex items-center gap-2 border-b dark:border-slate-800 pb-2">
                                            <Wrench className="h-4 w-4" />
                                            Job Information
                                        </h3>
                                        <div className="text-sm space-y-2 text-muted-foreground">
                                            <p className="font-medium text-foreground">Job #{receipt.job.job_number}</p>
                                            <p>{receipt.job.description}</p>
                                            {receipt.job.technician && <p>Technician: {receipt.job.technician}</p>}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Items Table */}
                        <div className="mb-8">
                            <h3 className="font-semibold mb-4 text-foreground">Items</h3>
                            <div className="border dark:border-slate-800 rounded-lg overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-muted/50 dark:bg-slate-800/50">
                                        <tr className="text-muted-foreground">
                                            <th className="px-4 py-3 text-left">Description</th>
                                            <th className="px-4 py-3 text-left">SKU</th>
                                            <th className="px-4 py-3 text-right">Qty</th>
                                            <th className="px-4 py-3 text-right">Unit Price</th>
                                            <th className="px-4 py-3 text-right">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y dark:divide-slate-800">
                                        {receipt.items.map((item) => (
                                            <tr key={item.id} className="hover:bg-muted/30 dark:hover:bg-slate-800/30">
                                                <td className="px-4 py-3">
                                                    <div>
                                                        <p className="font-medium text-foreground">{item.description}</p>
                                                        <p className="text-xs text-muted-foreground capitalize">{item.type}</p>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-xs font-mono text-muted-foreground">{item.sku || '-'}</td>
                                                <td className="px-4 py-3 text-right text-foreground">{item.quantity}</td>
                                                <td className="px-4 py-3 text-right text-foreground">{formatCurrency(item.unit_price)}</td>
                                                <td className="px-4 py-3 text-right font-medium text-foreground">{formatCurrency(item.total)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Totals */}
                        <div className="flex justify-end mb-8">
                            <div className="w-full sm:w-72 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal:</span>
                                    <span className="text-foreground">{formatCurrency(receipt.subtotal)}</span>
                                </div>
                                {receipt.discount_total > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Discount:</span>
                                        <span className="text-amber-600 dark:text-amber-400">-{formatCurrency(receipt.discount_total)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Tax:</span>
                                    <span className="text-foreground">{formatCurrency(receipt.tax_total)}</span>
                                </div>
                                <Separator className="dark:bg-slate-800" />
                                <div className="flex justify-between font-bold text-lg text-foreground">
                                    <span>Total:</span>
                                    <span>{formatCurrency(receipt.total)}</span>
                                </div>
                                <Separator className="dark:bg-slate-800" />
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Amount Paid:</span>
                                    <span className="text-emerald-600 dark:text-emerald-400">{formatCurrency(receipt.amount_paid)}</span>
                                </div>
                                {receipt.balance_due > 0 && (
                                    <div className="flex justify-between font-medium text-amber-600 dark:text-amber-400">
                                        <span>Balance Due:</span>
                                        <span>{formatCurrency(receipt.balance_due)}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Payment Info */}
                        {receipt.payment_method && (
                            <div className="mb-6 p-4 bg-muted/30 dark:bg-slate-800/50 rounded-lg border dark:border-slate-800">
                                <h3 className="font-semibold flex items-center gap-2 mb-2 text-foreground">
                                    <CreditCard className="h-4 w-4" />
                                    Payment Information
                                </h3>
                                <div className="text-sm space-y-1 text-muted-foreground">
                                    <p>Method: <span className="capitalize text-foreground">{receipt.payment_method.replace('_', ' ')}</span></p>
                                    {receipt.payment_reference && (
                                        <p>Reference: <span className="text-foreground">{receipt.payment_reference}</span></p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Footer */}
                        <div className="text-center text-sm text-muted-foreground pt-6 border-t dark:border-slate-800">
                            <p>Thank you for your business!</p>
                            <p className="text-xs mt-1">This is a computer-generated receipt. No signature required.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .print\\:hidden { display: none !important; }
                    .max-w-4xl { max-width: 100% !important; margin: 0 !important; }
                    .bg-gray-50, .dark\\:bg-gray-900 { background-color: white !important; color: black !important; }
                    .text-muted-foreground { color: #4b5563 !important; }
                    .border, .border-t, .border-b { border-color: #e5e7eb !important; }
                }
            `}</style>
        </AppLayout>
    );
}