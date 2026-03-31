import { ReceiptGridCard } from './receipt-grid-card';
import { JSX } from 'react';

interface ReceiptItem {
    id: number;
    receipt_number: string;
    type: string;
    status: string;
    date: string;
    customer_name: string;
    total: number;
    items_count: number;
}

interface ReceiptGridViewProps {
    receipts: ReceiptItem[];
    onView: (id: number) => void;
    onPrint: (id: number) => void;
    onDownload: (id: number) => void;
    onDuplicate: (id: number) => void;
    onEmail: (id: number) => void;
    getStatusPill: (status: string) => JSX.Element;
    formatCurrency: (amount: number) => string;
}

export function ReceiptGridView({
    receipts,
    onView,
    onPrint,
    onDownload,
    onDuplicate,
    onEmail,
    getStatusPill,
    formatCurrency,
}: ReceiptGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {receipts.map((receipt) => (
                <ReceiptGridCard
                    key={receipt.id}
                    receipt={receipt}
                    onView={onView}
                    onPrint={onPrint}
                    onDownload={onDownload}
                    onDuplicate={onDuplicate}
                    onEmail={onEmail}
                    getStatusPill={getStatusPill}
                    formatCurrency={formatCurrency}
                />
            ))}
        </div>
    );
}