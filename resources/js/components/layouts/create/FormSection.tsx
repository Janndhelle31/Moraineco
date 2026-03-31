// components/layouts/FormSection.tsx
import { ReactNode } from 'react';
import { Label } from '@/components/ui/label';

interface FormSectionProps {
    children: ReactNode;
    className?: string;
}

export function FormGrid({ children, className = '' }: FormSectionProps) {
    return (
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}>
            {children}
        </div>
    );
}

interface FormFieldProps {
    label: string;
    required?: boolean;
    children: ReactNode;
    className?: string;
}

export function FormField({ label, required = false, children, className = '' }: FormFieldProps) {
    return (
        <div className={`space-y-2 ${className}`}>
            <Label className="
                text-xs 
                font-bold 
                uppercase 
                tracking-widest 
                text-gray-500 
                dark:text-gray-500
            ">
                {label}
                {required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            {children}
        </div>
    );
}