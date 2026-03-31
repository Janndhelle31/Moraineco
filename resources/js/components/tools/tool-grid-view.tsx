import { JSX } from 'react';
import { ToolGridCard } from './tool-grid-card';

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

interface ToolGridViewProps {
    tools: Tool[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusPill: (tool: Tool) => JSX.Element;
    getToolStatus: (tool: Tool) => string;
}

export function ToolGridView({
    tools,
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusPill,
    getToolStatus,
}: ToolGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {tools.map((tool) => (
                <ToolGridCard
                    key={tool.id}
                    tool={tool}
                    onView={onView}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onDownloadCertificate={onDownloadCertificate}
                    onPrint={onPrint}
                    onDelete={onDelete}
                    getStatusPill={getStatusPill}
                    getToolStatus={getToolStatus}
                />
            ))}
        </div>
    );
}