import { CustomerGridCard } from './customer-grid-card';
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

interface CustomerGridViewProps {
    customers: CustomerWithCounts[];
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

export function CustomerGridView({
    customers,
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
}: CustomerGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {customers.map((customer) => (
                <CustomerGridCard
                    key={customer.id}
                    customer={customer}
                    onView={onView}
                    onEdit={onEdit}
                    onDuplicate={onDuplicate}
                    onDelete={onDelete}
                    onViewVehicles={onViewVehicles}
                    onViewJobs={onViewJobs}
                    onSendEmail={onSendEmail}
                    onPrintDetails={onPrintDetails}
                    onExportData={onExportData}
                    getTypePill={getTypePill}
                />
            ))}
        </div>
    );
}