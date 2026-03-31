import { Package, Calendar, MapPin, Wrench, Eye, Edit, Copy, Download, Printer, Trash2, MoreVertical } from 'lucide-react';
import { DataCard } from '@/components/pages/data-card';
import { truncateText } from '@/lib/utils';
import { JSX } from 'react';

interface Tool {
    id: number;
    name: string;
    manufacturer: string;
    model: string;
    type: string;
    serial_number: string;
    status: string;
    next_calibration_date?: string;
    location?: string;
    certificate_number?: string;
}

interface ToolGridCardProps {
    tool: Tool;
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusPill: (tool: Tool) => JSX.Element;
    getToolStatus: (tool: Tool) => string;
}

export function ToolGridCard({
    tool,
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusPill,
    getToolStatus,
}: ToolGridCardProps) {
    const status = getToolStatus(tool);
    
    return (
        <DataCard
            key={tool.id}
            id={tool.id}
            title={truncateText(tool.name, 30)}
            subtitle={`${truncateText(tool.manufacturer, 15)} ${truncateText(tool.model, 15)}`}
            statusBadge={getStatusPill(tool)}
            metadata={[
                {
                    icon: <Package className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Type',
                    value: tool.type.replace('_', ' '),
                },
                {
                    icon: <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Next Cal',
                    value: tool.next_calibration_date 
                        ? new Date(tool.next_calibration_date).toLocaleDateString()
                        : 'Not scheduled',
                },
                {
                    icon: <MapPin className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Location',
                    value: tool.location || 'N/A',
                },
                {
                    icon: <Wrench className="h-3 w-3 text-gray-500 dark:text-gray-400" />,
                    label: 'Serial',
                    value: truncateText(tool.serial_number, 12),
                },
            ]}
            actions={{
                view: {
                    label: 'View Details',
                    onClick: () => onView(tool.id),
                    icon: <Eye className="h-3 w-3" />
                },
                edit: status !== 'retired' ? {
                    label: 'Edit',
                    onClick: () => onEdit(tool.id),
                    icon: <Edit className="h-3 w-3" />
                } : undefined,
                more: {
                    label: 'More Actions',
                    icon: <MoreVertical className="h-4 w-4" />,
                    items: [
                        {
                            label: 'Duplicate',
                            onClick: () => onDuplicate(tool.id),
                            icon: <Copy className="h-4 w-4" />
                        },
                        ...(tool.certificate_number ? [
                            {
                                label: 'Download Certificate',
                                onClick: () => onDownloadCertificate(tool.id),
                                icon: <Download className="h-4 w-4" />
                            },
                            {
                                label: 'Print',
                                onClick: () => onPrint(tool.id),
                                icon: <Printer className="h-4 w-4" />
                            }
                        ] : []),
                        {
                            label: 'Delete',
                            onClick: () => onDelete(tool.id),
                            icon: <Trash2 className="h-4 w-4" />,
                            className: 'text-red-600 dark:text-red-400'
                        }
                    ]
                }
            }}
            onClick={() => onView(tool.id)}
            className="bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow"
        />
    );
}