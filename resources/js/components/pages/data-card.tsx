// components/pages/data-card.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreVertical, Eye, Edit } from "lucide-react";
import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Action {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
    className?: string;
}

export interface DataCardProps {
    id: string | number;
    title: string;
    subtitle?: string;
    statusBadge?: React.ReactNode;
    metadata?: Array<{
        icon: React.ReactNode;
        label: string;
        value: string;
    }>;
    actions?: {
        view?: Action;
        edit?: Action;
        more?: {
            label: string;
            icon?: React.ReactNode;
            items: Action[];
        };
        custom?: Action[];
    };
    onClick?: () => void;
    className?: string;
}

export function DataCard({
    id,
    title,
    subtitle,
    statusBadge,
    metadata = [],
    actions,
    onClick,
    className = "",
}: DataCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Card
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
        >
            <CardContent className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
                            {title}
                        </h3>
                        {subtitle && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                {subtitle}
                            </p>
                        )}
                    </div>
                    {statusBadge && (
                        <div className="ml-2 flex-shrink-0">
                            {statusBadge}
                        </div>
                    )}
                </div>

                {/* Metadata */}
                {metadata.length > 0 && (
                    <div className="space-y-2 mb-4">
                        {metadata.map((item, index) => (
                            <div key={index} className="flex items-center text-sm">
                                <div className="mr-2 text-gray-400 dark:text-gray-500">
                                    {item.icon}
                                </div>
                                <span className="text-gray-600 dark:text-gray-400">
                                    {item.label}:
                                </span>
                                <span className="ml-1 text-gray-900 dark:text-gray-200 font-medium">
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end gap-2 pt-2 border-t dark:border-gray-700">
                    {actions?.view && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                actions.view?.onClick();
                            }}
                            className="h-8 px-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                        >
                            <Eye className="h-4 w-4 mr-1" />
                            {actions.view.label}
                        </Button>
                    )}
                    
                    {actions?.edit && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                actions.edit?.onClick();
                            }}
                            className="h-8 px-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                        >
                            <Edit className="h-4 w-4 mr-1" />
                            {actions.edit.label}
                        </Button>
                    )}
                    
                    {actions?.more && actions.more.items.length > 0 && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => e.stopPropagation()}
                                    className="h-8 px-2"
                                >
                                    {actions.more.icon || <MoreVertical className="h-4 w-4" />}
                                    {actions.more.label !== "More Actions" && actions.more.label}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                {actions.more.items.map((item, idx) => (
                                    <DropdownMenuItem
                                        key={idx}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            item.onClick();
                                        }}
                                        className={item.className}
                                    >
                                        {item.icon && <span className="mr-2">{item.icon}</span>}
                                        {item.label}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                    
                    {actions?.custom && actions.custom.map((action, idx) => (
                        <Button
                            key={idx}
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                action.onClick();
                            }}
                            className={`h-8 px-2 ${action.className || ''}`}
                        >
                            {action.icon && <span className="mr-1">{action.icon}</span>}
                            {action.label}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}