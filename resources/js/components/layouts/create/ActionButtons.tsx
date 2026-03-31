// components/layouts/ActionButtons.tsx
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

interface ActionButtonsProps {
    cancelUrl: string;
    submitLabel?: string;
    isSubmitting?: boolean;
    className?: string;
}

export default function ActionButtons({ 
    cancelUrl, 
    submitLabel = 'Save Changes',
    isSubmitting = false,
    className = ''
}: ActionButtonsProps) {
    return (
        <div className={`
            flex 
            justify-end 
            items-center 
            gap-4 
            pt-6 
            border-t 
            border-gray-200 
            dark:border-gray-800
            ${className}
        `}>
            <Link 
                href={cancelUrl} 
                className="
                    text-gray-600 
                    dark:text-gray-500 
                    hover:text-gray-900 
                    dark:hover:text-gray-300 
                    text-sm 
                    font-medium
                    transition-colors
                    duration-200
                "
            >
                Cancel
            </Link>
            <Button 
                type="submit"
                disabled={isSubmitting}
                className="
                    bg-blue-600 
                    hover:bg-blue-700 
                    dark:bg-blue-600 
                    dark:hover:bg-blue-500 
                    text-white 
                    font-bold 
                    px-6
                    md:px-10 
                    py-2
                    md:py-6
                    rounded-lg 
                    shadow-lg 
                    shadow-blue-200/50 
                    dark:shadow-blue-900/20
                    transition-all
                    duration-200
                    hover:scale-105
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                    disabled:hover:scale-100
                "
            >
                {isSubmitting ? 'Saving...' : submitLabel}
            </Button>
        </div>
    );
}