import { Search } from 'lucide-react';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { getJobTableColumns } from './job-table-columns';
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

interface JobListViewProps {
    jobs: JobWithRelations[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusBadge: (status: string) => JSX.Element;
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function JobListView({
    jobs,
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusBadge,
    activeFiltersCount,
    onClearFilters,
}: JobListViewProps) {
    const columns = getJobTableColumns({
        onView,
        onEdit,
        onDuplicate,
        onDownloadCertificate,
        onPrint,
        onDelete,
        getStatusBadge,
    });

    return (
        <DataTableMobile
            data={jobs}
            columns={columns}
            keyExtractor={(job) => job.id}
            onRowClick={(job) => onView(job.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No calibration jobs found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Create your first calibration job to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={onClearFilters}
                />
            }
        />
    );
}