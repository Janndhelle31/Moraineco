import { useState } from 'react';
import { router } from '@inertiajs/react';

interface Filters {
    search?: string;
    type?: string;
    applies_to?: string;
    validity_status?: string;
    is_active?: boolean;
}

export function useDiscountFilters(
    initialFilters: Filters,
    onSearchingChange?: (isSearching: boolean) => void
) {
    const [search, setSearch] = useState(initialFilters.search || '');
    const [typeFilter, setTypeFilter] = useState(initialFilters.type || 'all');
    const [appliesToFilter, setAppliesToFilter] = useState(initialFilters.applies_to || 'all');
    const [validityFilter, setValidityFilter] = useState(initialFilters.validity_status || 'all');
    const [showInactive, setShowInactive] = useState(initialFilters.is_active ?? true);

    const handleFilterChange = (additionalParams = {}) => {
        onSearchingChange?.(true);
        const params: any = {
            search: search || undefined,
            type: typeFilter !== 'all' ? typeFilter : undefined,
            applies_to: appliesToFilter !== 'all' ? appliesToFilter : undefined,
            validity_status: validityFilter !== 'all' ? validityFilter : undefined,
            is_active: showInactive ? undefined : true,
            ...additionalParams,
        };

        Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

        router.get('/discounts', params, {
            preserveState: true,
            preserveScroll: true,
            onFinish: () => onSearchingChange?.(false),
        });
    };

    const handleTypeChange = (value: string) => {
        setTypeFilter(value);
        handleFilterChange({ type: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleAppliesToChange = (value: string) => {
        setAppliesToFilter(value);
        handleFilterChange({ applies_to: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleValidityChange = (value: string) => {
        setValidityFilter(value);
        handleFilterChange({ validity_status: value !== 'all' ? value : undefined, page: 1 });
    };

    const handleToggleInactive = (checked: boolean) => {
        setShowInactive(checked);
        handleFilterChange({ is_active: checked ? undefined : true, page: 1 });
    };

    const clearFilters = () => {
        setSearch('');
        setTypeFilter('all');
        setAppliesToFilter('all');
        setValidityFilter('all');
        setShowInactive(true);
        router.get('/discounts', {}, { preserveState: true });
    };

    const activeFiltersCount = [
        search && 'search',
        typeFilter !== 'all' && 'type',
        appliesToFilter !== 'all' && 'applies_to',
        validityFilter !== 'all' && 'validity',
        !showInactive && 'active_only',
    ].filter(Boolean).length;

    return {
        search,
        setSearch,
        typeFilter,
        setTypeFilter,
        appliesToFilter,
        setAppliesToFilter,
        validityFilter,
        setValidityFilter,
        showInactive,
        setShowInactive,
        activeFiltersCount,
        handleFilterChange,
        handleTypeChange,
        handleAppliesToChange,
        handleValidityChange,
        handleToggleInactive,
        clearFilters,
    };
}