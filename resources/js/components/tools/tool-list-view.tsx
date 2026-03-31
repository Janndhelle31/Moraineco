import { Search } from 'lucide-react';
import { DataTableMobile } from '@/components/pages/data-table-mobile';
import { EmptyState } from '@/components/ui/empty-state';
import { getToolTableColumns } from './tool-table-columns';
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

interface ToolListViewProps {
    tools: Tool[];
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDuplicate: (id: number) => void;
    onDownloadCertificate: (id: number) => void;
    onPrint: (id: number) => void;
    onDelete: (id: number) => void;
    getStatusBadge: (tool: Tool) => JSX.Element;
    getToolStatus: (tool: Tool) => string;
    activeFiltersCount: number;
    onClearFilters: () => void;
}

export function ToolListView({
    tools,
    onView,
    onEdit,
    onDuplicate,
    onDownloadCertificate,
    onPrint,
    onDelete,
    getStatusBadge,
    getToolStatus,
    activeFiltersCount,
    onClearFilters,
}: ToolListViewProps) {
    const columns = getToolTableColumns({
        onView,
        onEdit,
        onDuplicate,
        onDownloadCertificate,
        onPrint,
        onDelete,
        getStatusBadge,
        getToolStatus,
    });

    return (
        <DataTableMobile
            data={tools}
            columns={columns}
            keyExtractor={(tool) => tool.id}
            onRowClick={(tool) => onView(tool.id)}
            emptyState={
                <EmptyState
                    icon={Search}
                    title="No tools found"
                    description={activeFiltersCount > 0 
                        ? 'Try clearing your filters' 
                        : 'Add your first tool to get started'}
                    showClearFilters={activeFiltersCount > 0}
                    onClearFilters={onClearFilters}
                />
            }
        />
    );
}