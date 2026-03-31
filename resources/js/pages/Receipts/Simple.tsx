import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    Receipt,
    Printer,
    Download,
    ArrowLeft,
    CheckCircle2,
    Package,
    DollarSign,
    Hash,
    Calendar,
    User,
    CreditCard
} from 'lucide-react';
import { useState } from 'react';

interface Props extends PageProps {
    sale: {
        id: string | number;
        receipt_number: string;
        date: string;
        customer_name: string;
        items: Array<{
            name: string;
            quantity: number;
            price: number;
        }>;
        subtotal: number;
        tax: number;
        total: number;
        payment_method: string;
        cashier: string;
    };
}

const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export default function SimpleReceipt({ sale }: Props) {
    const [isPrinting, setIsPrinting] = useState(false);

    const handlePrint = () => {
        setIsPrinting(true);
        window.print();
        setTimeout(() => setIsPrinting(false), 500);
    };

    const handleDownload = () => {
        router.get(`/receipts/${sale.id}/simple/pdf`);
    };

    return (
        <AppLayout>
            <Head title={`Receipt ${sale.receipt_number}`} />

            <div className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 pt-6 print:p-0">
                {/* Actions */}
                <div className="flex justify-between items-center mb-4 print:hidden">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/sales">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Sales
                        </Link>
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleDownload}>
                            <Download className="mr-2 h-4 w-4" />
                            PDF
                        </Button>
                        <Button onClick={handlePrint} disabled={isPrinting}>
                            <Printer className="mr-2 h-4 w-4" />
                            {isPrinting ? 'Printing...' : 'Print'}
                        </Button>
                    </div>
                </div>

                {/* Receipt Card */}
                <Card className="max-w-2xl mx-auto print:shadow-none print:border-0">
                    <CardContent className="p-6 sm:p-8">
                        {/* Store Header */}
                        <div className="text-center mb-6">
                            <div className="flex justify-center mb-2">
                                <Receipt className="h-10 w-10 text-primary" />
                            </div>
                            <h1 className="text-2xl font-bold">AutoTech Solutions</h1>
                            <p className="text-sm text-muted-foreground">123 Main Street, City, ST 12345</p>
                            <p className="text-sm text-muted-foreground">Tel: (555) 123-4567</p>
                        </div>

                        {/* Receipt Info */}
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-bold">SALES RECEIPT</h2>
                                <p className="text-sm text-muted-foreground">#{sale.receipt_number}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {new Date(sale.date).toLocaleDateString()}
                                </p>
                                <p className="text-sm text-muted-foreground">Cashier: {sale.cashier}</p>
                            </div>
                        </div>

                        {/* Customer */}
                        <div className="mb-6 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm flex items-center gap-2">
                                <User className="h-4 w-4" />
                                <span className="font-semibold">Customer:</span> {sale.customer_name}
                            </p>
                        </div>

                        {/* Items */}
                        <div className="mb-6">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b">
                                        <th className="py-2 text-left">Item</th>
                                        <th className="py-2 text-right">Qty</th>
                                        <th className="py-2 text-right">Price</th>
                                        <th className="py-2 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sale.items.map((item, index) => (
                                        <tr key={index}>
                                            <td className="py-2">{item.name}</td>
                                            <td className="py-2 text-right">{item.quantity}</td>
                                            <td className="py-2 text-right">{formatCurrency(item.price)}</td>
                                            <td className="py-2 text-right font-medium">
                                                {formatCurrency(item.quantity * item.price)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Totals */}
                        <div className="flex justify-end mb-6">
                            <div className="w-48 space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal:</span>
                                    <span>{formatCurrency(sale.subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span>Tax:</span>
                                    <span>{formatCurrency(sale.tax)}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total:</span>
                                    <span>{formatCurrency(sale.total)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="mb-6 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm flex items-center gap-2">
                                <CreditCard className="h-4 w-4" />
                                <span className="font-semibold">Payment Method:</span>{' '}
                                <span className="capitalize">{sale.payment_method.replace('_', ' ')}</span>
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="text-center text-sm text-muted-foreground pt-6 border-t">
                            <p>Thank you for your purchase!</p>
                            <p className="text-xs mt-2">No refunds after 30 days</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .print\\:p-0 {
                        padding: 0 !important;
                    }
                    .print\\:shadow-none {
                        box-shadow: none !important;
                    }
                    .print\\:border-0 {
                        border: none !important;
                    }
                    .print\\:hidden {
                        display: none !important;
                    }
                    .max-w-2xl {
                        max-width: 100% !important;
                        margin: 0 !important;
                    }
                    .bg-muted {
                        background-color: #f1f5f9 !important;
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                }
            `}</style>
        </AppLayout>
    );
}