// components/tools/tool-table-columns.tsx
import { Link } from '@inertiajs/react';
import { Calendar, MapPin, MoreVertical, Eye, Edit, Copy, Download, Printer, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
    last_calibration_date?: string;
    next_calibration_date?: string;
    location?: string;
    certificate_number?: string;
}

interface ToolTableColumnsProps {
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusBadge: (tool: Tool) => JSX.Element;
    getToolStatus: (tool: Tool) => string;
}

export const getToolTableColumns = ({
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusBadge,
    getToolStatus,
}: ToolTableColumnsProps) => [
    {
        key: 'name',
        header: 'Tool',
        cell: (tool: Tool) => (
            <div>
                <Link href={`/tools/${tool.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                    {truncateText(tool.name, 25)}
                </Link>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                    {truncateText(tool.manufacturer, 15)} {truncateText(tool.model, 15)}
                </div>
            </div>
        ),
    },
    {
        key: 'type',
        header: 'Type',
        cell: (tool: Tool) => (
            <span className="capitalize text-gray-700 dark:text-gray-300">
                {tool.type.replace('_', ' ')}
            </span>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'serial_number',
        header: 'Serial #',
        cell: (tool: Tool) => (
            <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                {truncateText(tool.serial_number, 12)}
            </span>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'status',
        header: 'Status',
        cell: (tool: Tool) => (
            <div className="flex items-center">
                {getStatusBadge(tool)}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'last_calibration',
        header: 'Last Cal.',
        cell: (tool: Tool) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {tool.last_calibration_date 
                    ? new Date(tool.last_calibration_date).toLocaleDateString()
                    : 'Never'
                }
            </div>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'next_calibration',
        header: 'Next Cal.',
        cell: (tool: Tool) => {
            const status = getToolStatus(tool);
            const isOverdue = status === 'overdue';
            const isDueSoon = status === 'due_soon';
            
            return (
                <div className="flex items-center text-sm">
                    <Calendar className={`mr-2 h-3 w-3 ${
                        isOverdue ? 'text-rose-500 dark:text-rose-400' : 
                        isDueSoon ? 'text-amber-500 dark:text-amber-400' : 
                        'text-gray-500 dark:text-gray-400'
                    }`} />
                    <span className={
                        isOverdue ? 'text-rose-600 dark:text-rose-400 font-medium' : 
                        isDueSoon ? 'text-amber-600 dark:text-amber-400 font-medium' : 
                        'text-gray-700 dark:text-gray-300'
                    }>
                        {tool.next_calibration_date 
                            ? new Date(tool.next_calibration_date).toLocaleDateString()
                            : 'Not scheduled'
                        }
                    </span>
                </div>
            );
        },
        className: 'w-[120px]',
    },
    {
        key: 'location',
        header: 'Location',
        cell: (tool: Tool) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <MapPin className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {tool.location || 'N/A'}
            </div>
        ),
        className: 'w-[100px]',
        hideOnMobile: true,
    },
    {
        key: 'actions',
        header: 'Actions',
        cell: (tool: Tool) => {
            const status = getToolStatus(tool);
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => onView(tool.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                        </DropdownMenuItem>
                        {status !== 'retired' && (
                            <DropdownMenuItem onClick={() => onEdit(tool.id)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Tool
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => onDuplicate(tool.id)}>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                        </DropdownMenuItem>
                        {tool.certificate_number && (
                            <>
                                <DropdownMenuItem onClick={() => onDownloadCertificate(tool.id)}>
                                    <Download className="mr-2 h-4 w-4" />
                                    Download Certificate
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onPrint(tool.id)}>
                                    <Printer className="mr-2 h-4 w-4" />
                                    Print
                                </DropdownMenuItem>
                            </>
                        )}
                        <DropdownMenuItem 
                            onClick={() => onDelete(tool.id)}
                            className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
        className: 'w-[80px] text-center',
    },
];