import { Button } from '@/components/ui/button';
import { LayoutGrid, List } from 'lucide-react';

export type ViewMode = 'grid' | 'list';

interface ViewToggleProps {
    view: ViewMode;
    onViewChange: (view: ViewMode) => void;
    className?: string;
}

export function ViewToggle({ view, onViewChange, className = '' }: ViewToggleProps) {
    return (
        <div className={`flex items-center rounded-lg border bg-background p-1 ${className}`}>
            <Button
                variant={view === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => onViewChange('list')}
            >
                <List className="h-4 w-4" />
                <span className="sr-only">List view</span>
            </Button>
            <Button
                variant={view === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => onViewChange('grid')}
            >
                <LayoutGrid className="h-4 w-4" />
                <span className="sr-only">Grid view</span>
            </Button>
        </div>
    );
}