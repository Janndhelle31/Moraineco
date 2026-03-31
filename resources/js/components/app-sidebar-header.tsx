import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { NavUser } from '@/components/nav-user';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { Separator } from '@/components/ui/separator';
import { ThemeToggle } from '@/components/theme-toggle'; 

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-emerald-500/10 bg-white/50 backdrop-blur-sm dark:bg-zinc-950/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            
            {/* Background Subtle Glow: Matches Sidebar's Green vibe */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.02] to-transparent pointer-events-none" />

            <div className="relative flex items-center gap-2">
                <SidebarTrigger className="-ml-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" />
                <Separator orientation="vertical" className="mr-2 h-4 bg-emerald-500/20" />
                
                <div className="flex items-center gap-2 text-sm">
                    <span className="hidden font-bold tracking-tight text-zinc-800 dark:text-zinc-200 md:block whitespace-nowrap">
                        <span className="text-emerald-600 dark:text-emerald-500">Moraineco</span> Calibration Center System
                    </span>
                    
                    {breadcrumbs.length > 0 && (
                        <>
                            <span className="hidden text-emerald-500/30 md:block font-light">/</span>
                            <Breadcrumbs breadcrumbs={breadcrumbs} />
                        </>
                    )}
                </div>
            </div>
            
            <div className="relative flex items-center gap-4">
                {/* Visual separator for the actions area */}
                <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/[0.03] border border-emerald-500/5 dark:bg-emerald-500/[0.05]">
                    <ThemeToggle />
                    <Separator orientation="vertical" className="h-4 bg-emerald-500/10" />
                    <NavUser />
                </div>
            </div>
        </header>
    );
}