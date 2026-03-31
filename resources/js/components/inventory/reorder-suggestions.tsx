import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

interface ReorderSuggestion {
    part: {
        id: number;
        name: string;
        part_number?: string;
    };
    current_stock: number;
    suggested_order: number;
    estimated_cost: number;
    priority: 'high' | 'medium' | 'low';
}

interface ReorderSuggestionsProps {
    suggestions: ReorderSuggestion[];
    onReorder: (partId: number) => void;
    formatCurrency: (value: any) => string;
}

export function ReorderSuggestions({ suggestions, onReorder, formatCurrency }: ReorderSuggestionsProps) {
    if (!suggestions || suggestions.length === 0) {
        return null;
    }

    const priorityColors = {
        high: 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30',
        medium: 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30',
        low: 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30',
    };

    return (
        <Card className="dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
                <CardTitle className="flex items-center text-gray-900 dark:text-gray-100">
                    <RefreshCw className="mr-2 h-5 w-5 text-purple-500 dark:text-purple-400" />
                    Reorder Suggestions
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {suggestions.map((suggestion) => (
                        <div 
                            key={suggestion.part.id} 
                            className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg ${priorityColors[suggestion.priority]}`}
                        >
                            <div>
                                <p className="font-medium text-gray-900 dark:text-gray-100">{suggestion.part.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Part #: {suggestion.part.part_number}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-2 sm:mt-0">
                                <div className="text-sm">
                                    <span className="text-gray-500 dark:text-gray-400">Current:</span>{' '}
                                    <span className="font-bold text-amber-600 dark:text-amber-400">{suggestion.current_stock}</span>
                                </div>
                                <div className="text-sm">
                                    <span className="text-gray-500 dark:text-gray-400">Suggested:</span>{' '}
                                    <span className="font-bold text-gray-900 dark:text-gray-100">{suggestion.suggested_order}</span>
                                </div>
                                <div className="text-sm">
                                    <span className="text-gray-500 dark:text-gray-400">Est. Cost:</span>{' '}
                                    <span className="font-bold text-gray-900 dark:text-gray-100">${formatCurrency(suggestion.estimated_cost)}</span>
                                </div>
                                <Button 
                                    size="sm" 
                                    onClick={() => onReorder(suggestion.part.id)}
                                    className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600"
                                >
                                    <RefreshCw className="mr-2 h-3 w-3" />
                                    Reorder
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}