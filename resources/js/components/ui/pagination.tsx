// components/ui/pagination.tsx
import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- Sub-components with Emerald Styling ---

const PaginationContainer = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn("mx-auto flex w-full justify-center", className)}
    {...props}
  />
);

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn("flex flex-row items-center gap-1", className)} {...props} />
  )
);
PaginationContent.displayName = "PaginationContent";

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(
  ({ className, ...props }, ref) => <li ref={ref} className={cn("", className)} {...props} />
);
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = {
  isActive?: boolean;
  isDisabled?: boolean;
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">;

const PaginationLink = ({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) => (
  <a
    aria-current={isActive ? "page" : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? "outline" : "ghost",
        size,
      }),
      isActive && "border-emerald-500/50 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-500/30",
      !isActive && "hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:hover:text-emerald-400",
      className
    )}
    {...props}
  />
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to previous page"
    size="default"
    className={cn("gap-1 pl-2.5", className)}
    {...props}
  >
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </PaginationLink>
);

const PaginationNext = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to next page"
    size="default"
    className={cn("gap-1 pr-2.5", className)}
    {...props}
  >
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </PaginationLink>
);

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    aria-hidden
    className={cn("flex h-9 w-9 items-center justify-center text-emerald-600/50", className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
);

// --- Main Logic Component with all props ---

export interface PaginationProps {
  currentPage: number;
  totalPages?: number;
  lastPage?: number;  // Alias for totalPages
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  isDisabled?: boolean;  // Alias for isLoading
  className?: string;
  total?: number;  // For displaying total items
  from?: number;   // For displaying range
  to?: number;     // For displaying range
}

export function Pagination({
  currentPage,
  totalPages,
  lastPage,
  onPageChange,
  isLoading,
  isDisabled,
  className,
  total,
  from,
  to,
}: PaginationProps) {
  // Use lastPage as fallback if totalPages is not provided
  const effectiveTotalPages = totalPages || lastPage || 1;
  const loading = isLoading || isDisabled;

  const getPageNumbers = (): (number | string)[] => {
    const delta = 2;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];
    let l: number | undefined;

    for (let i = 1; i <= effectiveTotalPages; i++) {
      if (i === 1 || i === effectiveTotalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  return (
    <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Optional: Show range information */}
      {total !== undefined && from !== undefined && to !== undefined && (
        <p className="text-sm text-muted-foreground dark:text-gray-400">
          Showing {from} to {to} of {total} items
        </p>
      )}
      
      <PaginationContainer className={className}>
        <PaginationContent>
          {/* Previous Button */}
          <PaginationItem>
            <Button
              variant="ghost"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1 || loading}
              className="hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
          </PaginationItem>

          {/* Page Numbers */}
          {getPageNumbers().map((page, index) => (
            <PaginationItem key={index}>
              {page === "..." ? (
                <PaginationEllipsis />
              ) : (
                <Button
                  variant={currentPage === page ? "outline" : "ghost"}
                  size="icon"
                  onClick={() => onPageChange(Number(page))}
                  disabled={loading}
                  className={cn(
                    "transition-all duration-200",
                    currentPage === page 
                      ? "border-emerald-500/50 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-500/30" 
                      : "hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:hover:text-emerald-400"
                  )}
                >
                  {page}
                </Button>
              )}
            </PaginationItem>
          ))}

          {/* Next Button */}
          <PaginationItem>
            <Button
              variant="ghost"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === effectiveTotalPages || loading}
              className="hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </PaginationContainer>
    </div>
  );
}

export {
  PaginationContainer,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};