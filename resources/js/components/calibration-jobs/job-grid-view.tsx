import { JobGridCard } from './job-grid-card';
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

interface JobGridViewProps {
    jobs: JobWithRelations[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusPill: (status: string) => JSX.Element;
}

export function JobGridView({
    jobs,
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusPill,
}: JobGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {jobs.map((job) => (
                <JobGridCard
                    key={job.id}
                    job={job}
                    onView={onView}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onDownloadCertificate={onDownloadCertificate}
                    onPrint={onPrint}
                    onDelete={onDelete}
                    getStatusPill={getStatusPill}
                />
            ))}
        </div>
    );
}