import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from '@/components/ui/sheet';
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@/components/ui/select';

// Export FilterOption interface
export interface FilterOption {
    key: string;
    label: string;
    type: 'select' | 'date' | 'text';
    options?: Array<{ value: string; label: string }>;
}

interface SearchFilterBarProps {
    searchPlaceholder?: string;
    searchValue: string;
    onSearchChange: (value: string) => void;
    onSearch: () => void;
    filters?: FilterOption[];
    filterValues: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
    onClearFilters: () => void;
    activeFiltersCount?: number;
    isSearching?: boolean;
    className?: string;
}

export function SearchFilterBar({
    searchPlaceholder = 'Search...',
    searchValue,
    onSearchChange,
    onSearch,
    filters = [],
    filterValues,
    onFilterChange,
    onClearFilters,
    activeFiltersCount = 0,
    isSearching = false,
    className = '',
}: SearchFilterBarProps) {
    const [localSearch, setLocalSearch] = useState(searchValue);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (localSearch !== searchValue) {
                onSearchChange(localSearch);
                onSearch();
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [localSearch, searchValue, onSearchChange, onSearch]);

    const handleApplyFilters = () => {
        setIsSheetOpen(false);
    };

    return (
        <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${className}`}>
            {/* Search Input */}
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
                <Input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    className="pl-9 pr-20 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500"
                    disabled={isSearching}
                />
                {localSearch && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1/2 h-7 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                        onClick={() => {
                            setLocalSearch('');
                            onSearchChange('');
                            onSearch();
                        }}
                        disabled={isSearching}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            {/* Mobile Filters Sheet */}
            {filters.length > 0 && (
                <div className="block sm:hidden">
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                            <Button 
                                variant="outline" 
                                className="w-full border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                            >
                                <Filter className="mr-2 h-4 w-4" />
                                Filters
                                {activeFiltersCount > 0 && (
                                    <Badge variant="secondary" className="ml-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                                        {activeFiltersCount}
                                    </Badge>
                                )}
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="bottom" className="h-[80vh] bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                            <SheetHeader>
                                <SheetTitle className="text-gray-900 dark:text-gray-100">Filters</SheetTitle>
                            </SheetHeader>
                            <div className="mt-4 space-y-4 overflow-y-auto pb-20">
                                {filters.map((filter) => (
                                    <div key={filter.key} className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {filter.label}
                                        </label>
                                        {filter.type === 'select' && filter.options && (
                                            <Select
                                                value={filterValues[filter.key] || 'all'}
                                                onValueChange={(value) => onFilterChange(filter.key, value)}
                                            >
                                                <SelectTrigger className="w-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
                                                    <SelectValue placeholder={`Select ${filter.label}`} />
                                                </SelectTrigger>
                                                <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                                    <SelectItem value="all" className="text-gray-900 dark:text-gray-100">
                                                        All {filter.label}
                                                    </SelectItem>
                                                    {filter.options.map((option) => (
                                                        <SelectItem key={option.value} value={option.value} className="text-gray-900 dark:text-gray-100">
                                                            {option.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        )}
                                        {filter.type === 'date' && (
                                            <Input
                                                type="date"
                                                value={filterValues[filter.key] || ''}
                                                onChange={(e) => onFilterChange(filter.key, e.target.value)}
                                                className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="fixed bottom-0 left-0 right-0 border-t bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 p-4">
                                <div className="flex gap-2">
                                    <Button 
                                        variant="outline" 
                                        className="flex-1 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                                        onClick={() => {
                                            onClearFilters();
                                            setIsSheetOpen(false);
                                        }}
                                    >
                                        Clear All
                                    </Button>
                                    <SheetClose asChild>
                                        <Button 
                                            className="flex-1 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200"
                                            onClick={handleApplyFilters}
                                        >
                                            Apply Filters
                                        </Button>
                                    </SheetClose>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            )}

            {/* Desktop Filters */}
            {filters.length > 0 && (
                <div className="hidden sm:flex items-center gap-2 flex-wrap">
                    {filters.map((filter) => (
                        <div key={filter.key}>
                            {filter.type === 'select' && filter.options && (
                                <Select
                                    value={filterValues[filter.key] || 'all'}
                                    onValueChange={(value) => onFilterChange(filter.key, value)}
                                >
                                    <SelectTrigger className="w-[140px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
                                        <SelectValue placeholder={filter.label} />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                        <SelectItem value="all" className="text-gray-900 dark:text-gray-100">
                                            All {filter.label}
                                        </SelectItem>
                                        {filter.options.map((option) => (
                                            <SelectItem key={option.value} value={option.value} className="text-gray-900 dark:text-gray-100">
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                            {filter.type === 'date' && (
                                <Input
                                    type="date"
                                    placeholder={filter.label}
                                    value={filterValues[filter.key] || ''}
                                    onChange={(e) => onFilterChange(filter.key, e.target.value)}
                                    className="w-[140px] bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100"
                                />
                            )}
                        </div>
                    ))}
                    {activeFiltersCount > 0 && (
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={onClearFilters}
                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                        >
                            <X className="h-4 w-4 mr-1" />
                            Clear
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}