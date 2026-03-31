import { Calendar, DollarSign, Receipt, User, Eye, Printer, Download, Copy, MoreVertical } from 'lucide-react';
import { DataCard } from '@/components/pages/data-card';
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

interface ReceiptGridCardProps {
    receipt: ReceiptItem;
    onView: (id: number) => void;
    onPrint: (id: number) => void;
    onDownload: (id: number) => void;
    onDuplicate: (id: number) => void;
    onEmail: (id: number) => void;
    getStatusPill: (status: string) => JSX.Element;
    formatCurrency: (amount: number) => string;
}

export function ReceiptGridCard({
    receipt,
    onView,
    onPrint,
    onDownload,
    onDuplicate,
    onEmail,
    getStatusPill,
    formatCurrency,
}: ReceiptGridCardProps) {
    return (
        <DataCard
            key={receipt.id}
            id={receipt.id}
            title={`#${receipt.receipt_number}`}
            subtitle={receipt.customer_name}
            statusBadge={getStatusPill(receipt.status)}
            metadata={[
                {
                    icon: <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Date',
                    value: new Date(receipt.date).toLocaleDateString(),
                },
                {
                    icon: <DollarSign className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Total',
                    value: formatCurrency(receipt.total),
                },
                {
                    icon: <Receipt className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Items',
                    value: receipt.items_count.toString(),
                },
                {
                    icon: <User className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Type',
                    value: receipt.type.charAt(0).toUpperCase() + receipt.type.slice(1),
                },
            ]}
            actions={{
                view: {
                    label: 'View',
                    onClick: () => onView(receipt.id),
                    icon: <Eye className="h-3 w-3" />
                },
                more: {
                    label: 'More Actions',
                    icon: <MoreVertical className="h-4 w-4" />,
                    items: [
                        {
                            label: 'Print',
                            onClick: () => onPrint(receipt.id),
                            icon: <Printer className="h-4 w-4" />
                        },
                        {
                            label: 'Download PDF',
                            onClick: () => onDownload(receipt.id),
                            icon: <Download className="h-4 w-4" />
                        },
                        {
                            label: 'Duplicate',
                            onClick: () => onDuplicate(receipt.id),
                            icon: <Copy className="h-4 w-4" />
                        },
                        {
                            label: 'Email',
                            onClick: () => onEmail(receipt.id),
                            icon: <Receipt className="h-4 w-4" />
                        },
                    ]
                }
            }}
            onClick={() => onView(receipt.id)}
            className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
        />
    );
}