import { Link } from '@inertiajs/react';
import { Calendar, User, DollarSign, MoreVertical, Eye, Printer, Download, Copy, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { JSX } from 'react';

interface ReceiptItem {
    id: number;
    receipt_number: string;
    type: 'sale' | 'service' | 'job' | 'estimate';
    status: string;
    date: string;
    customer_name: string;
    total: number;
    items_count: number;
}

interface ReceiptTableColumnsProps {
    onView: (id: number) => void;
    onPrint: (id: number) => void;
    onDownload: (id: number) => void;
    onDuplicate: (id: number) => void;
    onEmail: (id: number) => void;
    getStatusBadge: (status: string) => JSX.Element;
    formatCurrency: (amount: number) => string;
}

export const getReceiptTableColumns = ({
    onView,
    onPrint,
    onDownload,
    onDuplicate,
    onEmail,
    getStatusBadge,
    formatCurrency,
}: ReceiptTableColumnsProps) => [
    {
        key: 'receipt_number',
        header: 'Receipt #',
        cell: (receipt: ReceiptItem) => (
            <Link href={`/receipts/${receipt.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                {receipt.receipt_number}
            </Link>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'type',
        header: 'Type',
        cell: (receipt: ReceiptItem) => (
            <span className="capitalize text-gray-700 dark:text-gray-300">{receipt.type}</span>
        ),
        className: 'w-[100px]',
    },
    {
        key: 'customer',
        header: 'Customer',
        cell: (receipt: ReceiptItem) => (
            <div className="flex items-center text-gray-700 dark:text-gray-300">
                <User className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {receipt.customer_name}
            </div>
        ),
    },
    {
        key: 'date',
        header: 'Date',
        cell: (receipt: ReceiptItem) => (
            <div className="flex items-center text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {new Date(receipt.date).toLocaleDateString()}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'total',
        header: 'Total',
        cell: (receipt: ReceiptItem) => (
            <div className="flex items-center font-medium text-gray-900 dark:text-gray-100">
                <DollarSign className="mr-1 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {formatCurrency(receipt.total)}
            </div>
        ),
        className: 'w-[100px]',
    },
    {
        key: 'status',
        header: 'Status',
        cell: (receipt: ReceiptItem) => getStatusBadge(receipt.status),
        className: 'w-[120px]',
    },
    {
        key: 'actions',
        header: 'Actions',
        cell: (receipt: ReceiptItem) => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onView(receipt.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Receipt
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onPrint(receipt.id)}>
                        <Printer className="mr-2 h-4 w-4" />
                        Print
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDownload(receipt.id)}>
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDuplicate(receipt.id)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEmail(receipt.id)}>
                        <Receipt className="mr-2 h-4 w-4" />
                        Email
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
        className: 'w-[80px] text-center',
    },
];