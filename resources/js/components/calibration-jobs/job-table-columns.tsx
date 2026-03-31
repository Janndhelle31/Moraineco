import { Link } from '@inertiajs/react';
import { Calendar, MoreVertical, Eye, Edit, Copy, Download, Printer, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { truncateText } from '@/lib/utils';
import { JSX } from 'react';

interface JobWithRelations {
    id: number;
    job_number: string;
    status: string;
    calibration_date: string;
    due_date: string;
    certificate_number?: string;
    tool: { id: number; name: string; serial_number: string } | null;
    customer: { id: number; name: string; email: string } | null;
}

interface JobTableColumnsProps {
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusBadge: (status: string) => JSX.Element;
}

export const getJobTableColumns = ({
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusBadge,
}: JobTableColumnsProps) => [
    {
        key: 'job_number',
        header: 'Job #',
        cell: (job: JobWithRelations) => (
            <Link href={`/calibration/jobs/${job.id}`} className="hover:underline font-medium text-gray-900 dark:text-gray-100">
                {truncateText(job.job_number, 15)}
            </Link>
        ),
        className: 'w-[100px]',
    },
    {
        key: 'tool',
        header: 'Tool',
        cell: (job: JobWithRelations) => (
            job.tool ? (
                <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">{truncateText(job.tool.name, 20)}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">SN: {truncateText(job.tool.serial_number, 10)}</div>
                </div>
            ) : <span className="text-gray-500 dark:text-gray-400">N/A</span>
        ),
    },
    {
        key: 'customer',
        header: 'Customer',
        cell: (job: JobWithRelations) => (
            job.customer ? (
                <div>
                    <div className="text-gray-900 dark:text-gray-100">{truncateText(job.customer.name, 20)}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 hidden lg:block">
                        {truncateText(job.customer.email, 25)}
                    </div>
                </div>
            ) : <span className="text-gray-500 dark:text-gray-400">Internal</span>
        ),
        hideOnMobile: true,
    },
    {
        key: 'status',
        header: 'Status',
        cell: (job: JobWithRelations) => (
            <div className="flex items-center">
                {getStatusBadge(job.status)}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'calibration_date',
        header: 'Cal. Date',
        cell: (job: JobWithRelations) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {new Date(job.calibration_date).toLocaleDateString()}
            </div>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'due_date',
        header: 'Due Date',
        cell: (job: JobWithRelations) => (
            <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                <Calendar className="mr-2 h-3 w-3 text-gray-500 dark:text-gray-400" />
                {new Date(job.due_date).toLocaleDateString()}
            </div>
        ),
        className: 'w-[120px]',
    },
    {
        key: 'certificate',
        header: 'Certificate',
        cell: (job: JobWithRelations) => (
            job.certificate_number ? (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-mono">
                    {truncateText(job.certificate_number, 12)}
                </span>
            ) : <span className="text-sm text-gray-500 dark:text-gray-400">-</span>
        ),
        className: 'w-[120px]',
        hideOnMobile: true,
    },
    {
        key: 'actions',
        header: 'Actions',
        cell: (job: JobWithRelations) => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onView(job.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                    </DropdownMenuItem>
                    {['pending', 'in_progress'].includes(job.status) && (
                        <DropdownMenuItem onClick={() => onEdit(job.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Job
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => onDuplicate(job.id)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                    </DropdownMenuItem>
                    {job.certificate_number && (
                        <>
                            <DropdownMenuItem onClick={() => onDownloadCertificate(job.id)}>
                                <Download className="mr-2 h-4 w-4" />
                                Download Certificate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onPrint(job.id)}>
                                <Printer className="mr-2 h-4 w-4" />
                                Print
                            </DropdownMenuItem>
                        </>
                    )}
                    <DropdownMenuItem 
                        onClick={() => onDelete(job.id)}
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