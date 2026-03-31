import { Link } from '@inertiajs/react';
import { 
    User, Mail, Building2, Phone, Car, FileText, MapPin, Calendar, 
    MoreVertical, Eye, Edit, Copy, Printer, Download, Trash2 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { truncateText } from '@/lib/utils';
import { JSX } from 'react';

interface CustomerWithCounts {
    id: number;
    name: string;
    email: string;
    type: string;
    company?: string;
    phone: string;
    city?: string;
    state?: string;
    vehicles_count?: number;
    jobs_count?: number;
    last_visit?: string;
}

interface CustomerTableColumnsProps {
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onViewVehicles: (id: number) => void;
    onViewJobs: (id: number) => void;
    onSendEmail: (id: number) => void;
    onPrintDetails: (id: number) => void;
    onExportData: (id: number) => void;
    getTypeBadge: (type: string) => JSX.Element;
}

export const getCustomerTableColumns = ({
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onViewVehicles,
    onViewJobs,
    onSendEmail,
    onPrintDetails,
    onExportData,
    getTypeBadge,
}: CustomerTableColumnsProps) => [
    {
        key: 'name',
        header: 'Customer',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/30">
                    <User className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                </div>
                <div>
                    <Link href={`/customers/${customer.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                        {truncateText(customer.name, 25)}
                    </Link>
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <Mail className="mr-1 h-3 w-3" />
                        {truncateText(customer.email, 20)}
                    </div>
                </div>
            </div>
        ),
    },
    {
        key: 'type',
        header: 'Type',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center">
                {getTypeBadge(customer.type)}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'company',
        header: 'Company',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Building2 className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {customer.company || '-'}
            </div>
        ),
        className: 'w-[150px]',
        hideOnMobile: true,
    },
    {
        key: 'phone',
        header: 'Phone',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Phone className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {customer.phone}
            </div>
        ),
        className: 'w-[140px]',
        hideOnMobile: true,
    },
    {
        key: 'vehicles',
        header: 'Vehicles',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center text-sm">
                <Car className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-gray-100">{customer.vehicles_count || 0}</span>
            </div>
        ),
        className: 'w-[100px]',
    },
    {
        key: 'jobs',
        header: 'Jobs',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <FileText className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {customer.jobs_count || 0}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'location',
        header: 'Location',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <MapPin className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {customer.city && customer.state ? (
                    <span>
                        {truncateText(customer.city, 12)}, {customer.state}
                    </span>
                ) : '-'}
            </div>
        ),
        className: 'w-[150px]',
        hideOnMobile: true,
    },
    {
        key: 'last_visit',
        header: 'Last Visit',
        cell: (customer: CustomerWithCounts) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {customer.last_visit 
                    ? new Date(customer.last_visit).toLocaleDateString()
                    : 'Never'
                }
            </div>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'actions',
        header: 'Actions',
        cell: (customer: CustomerWithCounts) => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onView(customer.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(customer.id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Customer
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDuplicate(customer.id)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onViewVehicles(customer.id)}>
                        <Car className="mr-2 h-4 w-4" />
                        View Vehicles
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onViewJobs(customer.id)}>
                        <FileText className="mr-2 h-4 w-4" />
                        View Jobs
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onSendEmail(customer.id)}>
                        <Mail className="mr-2 h-4 w-4" />
                        Send Email
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onPrintDetails(customer.id)}>
                        <Printer className="mr-2 h-4 w-4" />
                        Print Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onExportData(customer.id)}>
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                        onClick={() => onDelete(customer.id)}
                        className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
        className: 'w-[80px] text-center',
    },
];