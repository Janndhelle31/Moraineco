import { useState } from 'react';
import { router } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { DollarSign, Receipt, CreditCard, Loader2 } from 'lucide-react';

interface PaymentModalProps {
    job: {
        id: number;
        job_number: string;
        customer?: {
            id: number;
            name: string;
            email: string;
        };
        tool?: {
            name: string;
        };
    };
    onClose: () => void;
    onSuccess: (receipt?: any) => void;
}

// Predefined job prices (you can modify these or make them dynamic)
const JOB_PRICES = {
    standard: 150.00,
    premium: 250.00,
    express: 350.00,
    custom: 0,
};

export function PaymentModal({ job, onClose, onSuccess }: PaymentModalProps) {
    const [processing, setProcessing] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState<'standard' | 'premium' | 'express' | 'custom'>('standard');
    const [customAmount, setCustomAmount] = useState<string>('');
    
    const [paymentData, setPaymentData] = useState({
        amount: JOB_PRICES.standard,
        payment_method: 'cash',
        payment_reference: '',
        notes: '',
    });

    const handlePackageChange = (value: string) => {
        const pkg = value as 'standard' | 'premium' | 'express' | 'custom';
        setSelectedPackage(pkg);
        
        if (pkg !== 'custom') {
            const amount = JOB_PRICES[pkg];
            setPaymentData({ ...paymentData, amount });
            setCustomAmount(''); // Clear custom amount when switching from custom
        }
    };

    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCustomAmount(value);
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue > 0) {
            setPaymentData({ ...paymentData, amount: numValue });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        
        router.post(`/calibration/jobs/${job.id}/process-payment`, paymentData, {
            onSuccess: (page: any) => {
                // Check if there's a receipt in the response
                const receipt = page?.props?.receipt || page?.props?.flash?.receipt;
                onSuccess(receipt);
                onClose(); // Close the modal on success
            },
            onError: (errors) => {
                console.error('Payment processing failed:', errors);
                // Show error message
                const errorMessage = Object.values(errors).join('\n');
                alert('Payment failed: ' + errorMessage);
                setProcessing(false);
            },
            onFinish: () => {
                setProcessing(false);
            },
        });
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    // Validate custom amount
    const isCustomAmountValid = () => {
        if (selectedPackage === 'custom') {
            const numValue = parseFloat(customAmount);
            return !isNaN(numValue) && numValue > 0;
        }
        return true;
    };

    return (
        <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-xl">
                        <DollarSign className="h-5 w-5 text-primary" />
                        Process Payment
                    </DialogTitle>
                    <DialogDescription>
                        Job #{job.job_number} - {job.tool?.name || 'Calibration Service'}
                    </DialogDescription>
                </DialogHeader>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Customer Info Summary */}
                    {job.customer && (
                        <div className="bg-muted/50 p-3 rounded-lg">
                            <p className="text-sm font-medium">{job.customer.name}</p>
                            <p className="text-xs text-muted-foreground">{job.customer.email}</p>
                        </div>
                    )}

                    {/* Package Selection */}
                    <div className="space-y-2">
                        <Label>Service Package</Label>
                        <Select
                            value={selectedPackage}
                            onValueChange={handlePackageChange}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select package" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="standard">
                                    Standard Calibration - {formatCurrency(JOB_PRICES.standard)}
                                </SelectItem>
                                <SelectItem value="premium">
                                    Premium Calibration - {formatCurrency(JOB_PRICES.premium)}
                                </SelectItem>
                                <SelectItem value="express">
                                    Express Calibration - {formatCurrency(JOB_PRICES.express)}
                                </SelectItem>
                                <SelectItem value="custom">Custom Amount</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Custom Amount Input */}
                    {selectedPackage === 'custom' && (
                        <div className="space-y-2">
                            <Label htmlFor="custom_amount">Custom Amount *</Label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                                <Input
                                    id="custom_amount"
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    placeholder="0.00"
                                    value={customAmount}
                                    onChange={handleCustomAmountChange}
                                    className="pl-7"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <Separator />

                    {/* Payment Amount Display */}
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount *</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                            <Input
                                id="amount"
                                type="number"
                                step="0.01"
                                min="0.01"
                                value={paymentData.amount}
                                onChange={(e) => {
                                    const value = parseFloat(e.target.value);
                                    if (!isNaN(value) && value > 0) {
                                        setPaymentData({
                                            ...paymentData,
                                            amount: value
                                        });
                                    }
                                }}
                                className="pl-7 font-medium"
                                required
                            />
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-2">
                        <Label htmlFor="payment_method">Payment Method *</Label>
                        <Select
                            value={paymentData.payment_method}
                            onValueChange={(value) => setPaymentData({
                                ...paymentData,
                                payment_method: value
                            })}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="cash">
                                    <div className="flex items-center">
                                        <span>Cash</span>
                                    </div>
                                </SelectItem>
                                <SelectItem value="credit_card">
                                    <div className="flex items-center">
                                        <CreditCard className="mr-2 h-4 w-4" />
                                        Credit Card
                                    </div>
                                </SelectItem>
                                <SelectItem value="debit_card">
                                    <div className="flex items-center">
                                        <CreditCard className="mr-2 h-4 w-4" />
                                        Debit Card
                                    </div>
                                </SelectItem>
                                <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                                <SelectItem value="check">Check</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Payment Reference */}
                    <div className="space-y-2">
                        <Label htmlFor="reference">Reference (Optional)</Label>
                        <Input
                            id="reference"
                            value={paymentData.payment_reference}
                            onChange={(e) => setPaymentData({
                                ...paymentData,
                                payment_reference: e.target.value
                            })}
                            placeholder="Check #, Transaction ID, etc."
                        />
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes (Optional)</Label>
                        <Input
                            id="notes"
                            value={paymentData.notes}
                            onChange={(e) => setPaymentData({
                                ...paymentData,
                                notes: e.target.value
                            })}
                            placeholder="Any payment notes..."
                        />
                    </div>

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button type="button" variant="outline" onClick={onClose} disabled={processing}>
                            Cancel
                        </Button>
                        <Button 
                            type="submit" 
                            disabled={processing || paymentData.amount <= 0 || !isCustomAmountValid()}
                            className="min-w-[140px]"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <Receipt className="mr-2 h-4 w-4" />
                                    Generate Receipt
                                </>
                            )}
                        </Button>
                    </DialogFooter>

                    {/* Payment Summary */}
                    <div className="text-xs text-muted-foreground text-center">
                        <p>Receipt will be generated automatically after payment</p>
                        <p className="mt-1 font-medium">Total: {formatCurrency(paymentData.amount)}</p>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}