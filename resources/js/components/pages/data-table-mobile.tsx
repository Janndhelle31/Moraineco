import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ReactNode } from 'react';

interface Column<T> {
    key: keyof T | string;
    header: string;
    cell: (item: T) => ReactNode;
    className?: string;
    hideOnMobile?: boolean;
}

interface DataTableMobileProps<T> {
    data: T[];
    columns: Column<T>[];
    keyExtractor: (item: T) => string | number;
    onRowClick?: (item: T) => void;
    emptyState?: ReactNode;
    className?: string;
}

export function DataTableMobile<T>({
    data,
    columns,
    keyExtractor,
    onRowClick,
    emptyState,
    className = '',
}: DataTableMobileProps<T>) {
    // Split columns for mobile vs desktop
    const mobileColumns = columns.filter(col => !col.hideOnMobile);
    const desktopColumns = columns;

    if (data.length === 0) {
        return emptyState ? <>{emptyState}</> : null;
    }

    return (
        <>
            {/* Mobile View - Card Layout */}
            <div className="block md:hidden space-y-3">
                {data.map((item) => (
                    <div
                        key={keyExtractor(item)}
                        className={`rounded-lg border bg-card p-4 transition-colors ${
                            onRowClick ? 'cursor-pointer hover:bg-accent/50' : ''
                        }`}
                        onClick={() => onRowClick?.(item)}
                    >
                        <div className="space-y-3">
                            {mobileColumns.map((column) => (
                                <div key={String(column.key)} className="flex items-start justify-between">
                                    <span className="text-sm text-muted-foreground">{column.header}</span>
                                    <div className="text-right">{column.cell(item)}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop View - Traditional Table */}
            <div className="hidden md:block rounded-md border overflow-x-auto">
                <Table className={className}>
                    <TableHeader>
                        <TableRow>
                            {desktopColumns.map((column) => (
                                <TableHead key={String(column.key)} className={column.className}>
                                    {column.header}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item) => (
                            <TableRow
                                key={keyExtractor(item)}
                                className={onRowClick ? 'cursor-pointer hover:bg-accent/50' : ''}
                                onClick={() => onRowClick?.(item)}
                            >
                                {desktopColumns.map((column) => (
                                    <TableCell key={String(column.key)} className={column.className}>
                                        {column.cell(item)}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </>
    );
}