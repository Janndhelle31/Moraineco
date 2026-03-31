import { Calendar, Wrench, User, FileText, Eye, Edit, Copy, Download, Printer, Trash2, MoreVertical } from 'lucide-react';
import { DataCard } from '@/components/pages/data-card';
import { truncateText } from '@/lib/utils';
import { JSX } from 'react';

interface JobWithRelations {
    id: number;
    job_number: string;
    due_date: string;
    certificate_number?: string;
    status: string;
    tool: { id: number; name: string; serial_number: string } | null;
    customer: { id: number; name: string; email: string } | null;
}

interface JobGridCardProps {
    job: JobWithRelations;
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusPill: (status: string) => JSX.Element;
}

export function JobGridCard({
    job,
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusPill,
}: JobGridCardProps) {
    return (
        <DataCard
            key={job.id}
            id={job.id}
            title={`Job #${truncateText(job.job_number, 15)}`}
            subtitle={job.tool?.name ? truncateText(job.tool.name, 25) : 'No tool assigned'}
            statusBadge={getStatusPill(job.status)}
            metadata={[
                {
                    icon: <Calendar className="h-3 w-3" />,
                    label: 'Due',
                    value: new Date(job.due_date).toLocaleDateString(),
                },
                {
                    icon: <Wrench className="h-3 w-3" />,
                    label: 'Tool SN',
                    value: job.tool?.serial_number ? truncateText(job.tool.serial_number, 10) : 'N/A',
                },
                {
                    icon: <User className="h-3 w-3" />,
                    label: 'Customer',
                    value: job.customer?.name ? truncateText(job.customer.name, 15) : 'Internal',
                },
                {
                    icon: <FileText className="h-3 w-3" />,
                    label: 'Certificate',
                    value: job.certificate_number ? truncateText(job.certificate_number, 10) : 'Pending',
                },
            ]}
            actions={{
                view: {
                    label: 'View Details',
                    onClick: () => onView(job.id),
                    icon: <Eye className="h-3 w-3" />
                },
                edit: ['pending', 'in_progress'].includes(job.status) ? {
                    label: 'Edit',
                    onClick: () => onEdit(job.id),
                    icon: <Edit className="h-3 w-3" />
                } : undefined,
                more: {
                    label: 'More Actions',
                    icon: <MoreVertical className="h-4 w-4" />,
                    items: [
                        {
                            label: 'Duplicate',
                            onClick: () => onDuplicate(job.id),
                            icon: <Copy className="h-4 w-4" />
                        },
                        ...(job.certificate_number ? [
                            {
                                label: 'Download Certificate',
                                onClick: () => onDownloadCertificate(job.id),
                                icon: <Download className="h-4 w-4" />
                            },
                            {
                                label: 'Print',
                                onClick: () => onPrint(job.id),
                                icon: <Printer className="h-4 w-4" />
                            }
                        ] : []),
                        {
                            label: 'Delete',
                            onClick: () => onDelete(job.id),
                            icon: <Trash2 className="h-4 w-4" />,
                            className: 'text-red-600 dark:text-red-400'
                        }
                    ]
                }
            }}
            onClick={() => onView(job.id)}
            className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
        />
    );
}