import { Mail, Phone, Car, MapPin, Eye, Edit, Copy, FileText, Printer, Download, Trash2, MoreVertical } from 'lucide-react';
import { DataCard } from '@/components/pages/data-card';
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
}

interface CustomerGridCardProps {
    customer: CustomerWithCounts;
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDelete: (id: number) => void;
    onViewVehicles: (id: number) => void;
    onViewJobs: (id: number) => void;
    onSendEmail: (id: number) => void;
    onPrintDetails: (id: number) => void;
    onExportData: (id: number) => void;
    getTypePill: (type: string) => JSX.Element;
}

export function CustomerGridCard({
    customer,
    onView,
    onEdit,
    onDuplicate,
    onDelete,
    onViewVehicles,
    onViewJobs,
    onSendEmail,
    onPrintDetails,
    onExportData,
    getTypePill,
}: CustomerGridCardProps) {
    return (
        <DataCard
            key={customer.id}
            id={customer.id}
            title={truncateText(customer.name, 30)}
            subtitle={customer.company || 'Individual'}
            statusBadge={getTypePill(customer.type)}
            metadata={[
                {
                    icon: <Mail className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Email',
                    value: truncateText(customer.email, 20),
                },
                {
                    icon: <Phone className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Phone',
                    value: customer.phone,
                },
                {
                    icon: <Car className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Vehicles',
                    value: customer.vehicles_count?.toString() || '0',
                },
                {
                    icon: <MapPin className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Location',
                    value: customer.city && customer.state 
                        ? `${truncateText(customer.city, 10)}, ${customer.state}`
                        : 'N/A',
                },
            ]}
            actions={{
                view: {
                    label: 'View Details',
                    onClick: () => onView(customer.id),
                    icon: <Eye className="h-3 w-3" />
                },
                edit: {
                    label: 'Edit',
                    onClick: () => onEdit(customer.id),
                    icon: <Edit className="h-3 w-3" />
                },
                more: {
                    label: 'More Actions',
                    icon: <MoreVertical className="h-4 w-4" />,
                    items: [
                        {
                            label: 'Duplicate',
                            onClick: () => onDuplicate(customer.id),
                            icon: <Copy className="h-4 w-4" />
                        },
                        {
                            label: 'View Vehicles',
                            onClick: () => onViewVehicles(customer.id),
                            icon: <Car className="h-4 w-4" />
                        },
                        {
                            label: 'View Jobs',
                            onClick: () => onViewJobs(customer.id),
                            icon: <FileText className="h-4 w-4" />
                        },
                        {
                            label: 'Send Email',
                            onClick: () => onSendEmail(customer.id),
                            icon: <Mail className="h-4 w-4" />
                        },
                        {
                            label: 'Print Details',
                            onClick: () => onPrintDetails(customer.id),
                            icon: <Printer className="h-4 w-4" />
                        },
                        {
                            label: 'Export Data',
                            onClick: () => onExportData(customer.id),
                            icon: <Download className="h-4 w-4" />
                        },
                        {
                            label: 'Delete',
                            onClick: () => onDelete(customer.id),
                            icon: <Trash2 className="h-4 w-4" />,
                            className: 'text-red-600 dark:text-red-400'
                        }
                    ]
                }
            }}
            onClick={() => onView(customer.id)}
            className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
        />
    );
}