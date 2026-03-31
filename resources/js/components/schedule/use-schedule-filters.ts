// components/schedule/use-schedule-filters.ts
import { useState } from 'react';
import { router } from '@inertiajs/react';

interface Filters {
    search?: string;
    status?: string;
    technician?: string;
}

export function useScheduleFilters(
    initialFilters: Filters,
    onSearchingChange?: (isSearching: boolean) => void
) {
    const [selectedTechnician, setSelectedTechnician] = useState(initialFilters.technician || 'all');
    const [statusFilter, setStatusFilter] = useState(initialFilters.status || 'all');
    const [search, setSearch] = useState(initialFilters.search || '');

    const handleFilterChange = (additionalParams = {}) => {
        onSearchingChange?.(true);
        const params: any = {
            search: search || undefined,
            status: statusFilter !== 'all' ? statusFilter : undefined,
            technician: selectedTechnician !== 'all' ? selectedTechnician : undefined,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/schedule', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => onSearchingChange?.(false),
        });
    };

    const handleTechnicianChange = (value: string) => {
        setSelectedTechnician(value);
        handleFilterChange({ 
            technician: value !== 'all' ? value : undefined, 
            page: 1 
        });
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        handleFilterChange({ 
            status: value !== 'all' ? value : undefined, 
            page: 1 
        });
    };

    const clearFilters = () => {
        setSearch('');
        setSelectedTechnician('all');
        setStatusFilter('all');
        router.get('/schedule', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        statusFilter !== 'all' && 'status',
        selectedTechnician !== 'all' && 'technician',
    ].filter(Boolean).length;

    return {
        search,
        setSearch,
        selectedTechnician,
        setSelectedTechnician,
        statusFilter,
        setStatusFilter,
        activeFiltersCount,
        handleFilterChange,
        handleTechnicianChange,
        handleStatusChange,
        clearFilters,
    };
}