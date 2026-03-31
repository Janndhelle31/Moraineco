import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Receipt, Printer, Download } from 'lucide-react';
import { router } from '@inertiajs/react';

interface PaymentSuccessModalProps {
    receipt: {
        id: number;
        receipt_number: string;
    };
    onClose: () => void;
}

export function PaymentSuccessModal({ receipt, onClose }: PaymentSuccessModalProps) {
    const handlePrint = () => {
        router.get(`/receipts/${receipt.id}/print`);
    };

    const handleDownload = () => {
        router.get(`/receipts/${receipt.id}/pdf`);
    };

    const handleView = () => {
        router.get(`/receipts/${receipt.id}`);
        onClose();
    };

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-center justify-center">
                        <div className="bg-green-100 p-3 rounded-full">
                            <CheckCircle2 className="h-8 w-8 text-green-600" />
                        </div>
                    </DialogTitle>
                </DialogHeader>
                
                <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold">Payment Successful!</h3>
                    <p className="text-muted-foreground">
                        Receipt #{receipt.receipt_number} has been generated.
                    </p>
                </div>

                <div className="flex justify-center gap-2 py-4">
                    <Button variant="outline" onClick={handlePrint}>
                        <Printer className="mr-2 h-4 w-4" />
                        Print
                    </Button>
                    <Button variant="outline" onClick={handleDownload}>
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </Button>
                    <Button onClick={handleView}>
                        <Receipt className="mr-2 h-4 w-4" />
                        View
                    </Button>
                </div>

                <DialogFooter className="sm:justify-center">
                    <Button variant="ghost" onClick={onClose}>
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}