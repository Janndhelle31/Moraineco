// components/layouts/index/data-table-layout.tsx
import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SearchFilterBar, FilterOption } from '@/components/pages/search-filter-bar';
import { ViewToggle, ViewMode } from '@/components/view-toggle';

interface DataTableLayoutProps<T extends string = ViewMode> {
    title: string;
    searchPlaceholder: string;
    searchValue: string;
    onSearchChange: (value: string) => void;
    onSearch: () => void;
    filters?: FilterOption[];
    filterValues?: Record<string, string>;
    onFilterChange?: (key: string, value: string) => void;
    onClearFilters?: () => void;
    activeFiltersCount?: number;
    isSearching?: boolean;
    viewMode: T;
    onViewModeChange: (mode: T) => void;
    children: ReactNode;
    headerActions?: ReactNode;
    showViewToggle?: boolean; // Add this prop to optionally hide the view toggle
}

export function DataTableLayout<T extends string = ViewMode>({
    title,
    searchPlaceholder,
    searchValue,
    onSearchChange,
    onSearch,
    filters,
    filterValues = {},
    onFilterChange,
    onClearFilters,
    activeFiltersCount = 0,
    isSearching = false,
    viewMode,
    onViewModeChange,
    children,
    headerActions,
    showViewToggle = true, // Default to true for backward compatibility
}: DataTableLayoutProps<T>) {
    return (
        <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-4">
                    <CardTitle className="text-gray-900 dark:text-gray-100">{title}</CardTitle>
                    {headerActions}
                </div>
                
                <SearchFilterBar
                    searchPlaceholder={searchPlaceholder}
                    searchValue={searchValue}
                    onSearchChange={onSearchChange}
                    onSearch={onSearch}
                    filters={filters}
                    filterValues={filterValues}
                    onFilterChange={onFilterChange || (() => {})}
                    onClearFilters={onClearFilters || (() => {})}
                    activeFiltersCount={activeFiltersCount}
                    isSearching={isSearching}
                />
                
                {showViewToggle && (
                    <div className="flex justify-end mt-4">
                        <ViewToggle view={viewMode as ViewMode} onViewChange={onViewModeChange as (mode: ViewMode) => void} />
                    </div>
                )}
            </CardHeader>
            
            <CardContent>
                {children}
            </CardContent>
        </Card>
    );
}