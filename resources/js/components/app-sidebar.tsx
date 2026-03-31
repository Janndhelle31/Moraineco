import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { 
    Sidebar, 
    SidebarContent, 
    SidebarFooter, 
    SidebarHeader, 
    SidebarMenu, 
    SidebarMenuItem, 
    SidebarMenuButton, 
    SidebarGroup, 
    SidebarGroupLabel 
} from '@/components/ui/sidebar';
import { Link } from '@inertiajs/react';
import { 
    LayoutGrid, Wrench, Users, Package, ClipboardList, 
    Car, BarChart3, FileText, Percent, Receipt, Archive 
} from 'lucide-react';

const mainNavItems = [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    { title: 'Calibration Jobs', href: '/calibration/jobs', icon: ClipboardList },
    { title: 'Schedule', href: '/schedule', icon: FileText },
];

const inventoryNavItems = [
    { title: 'Tools & Equipment', href: '/tools', icon: Wrench },
    { title: 'Inventory', href: '/inventory', icon: Archive },
    { title: 'Car Parts', href: '/parts', icon: Package },
    { title: 'Vehicles', href: '/vehicles', icon: Car },
];

const salesNavItems = [
    { title: 'Customers', href: '/customers', icon: Users },
    { title: 'Receipts', href: '/receipts', icon: Receipt },
    { title: 'Discounts & Pricing', href: '/discounts', icon: Percent },
    { title: 'Reports', href: '/reports', icon: BarChart3 },
];

export function AppSidebar() {
    return (
        <Sidebar 
            collapsible="icon" 
            variant="inset" 
            className="border-r border-emerald-500/10 bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-zinc-950 transition-colors duration-300"
        >
            {/* HEADER */}
            <SidebarHeader className="pt-4 pb-2 px-0 items-center justify-center overflow-hidden relative border-b border-emerald-500/10 dark:border-emerald-500/20">
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.06] to-transparent dark:from-emerald-500/[0.12] pointer-events-none" />
                
                <SidebarMenu className="relative z-10">
                    <SidebarMenuItem className="flex justify-center">
                        <SidebarMenuButton 
                            size="lg" 
                            asChild 
                            className="hover:bg-transparent focus-visible:ring-0 h-auto group/logo w-fit p-0 min-h-0"
                        >
                            <Link href="/dashboard" className="flex flex-col items-center justify-center p-2">
                                <div className="relative flex items-center justify-center transition-all duration-500 group-hover/logo:scale-105">
                                    <div className="absolute inset-0 bg-emerald-500/20 dark:bg-emerald-400/20 blur-[25px] rounded-full opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                                    <img 
                                        src="/morainecolightnobackground.svg" 
                                        alt="Moraineco" 
                                        className="h-14 w-auto object-contain block dark:hidden group-data-[collapsible=icon]:h-9 transition-all duration-300 relative z-10 drop-shadow-[0_2px_4px_rgba(16,185,129,0.1)]" 
                                    />
                                    <img 
                                        src="/morainecodarknobackground.svg" 
                                        alt="Moraineco" 
                                        className="h-14 w-auto object-contain hidden dark:block group-data-[collapsible=icon]:h-9 transition-all duration-300 relative z-10 drop-shadow-[0_0_12px_rgba(16,185,129,0.4)]" 
                                    />
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* CONTENT WITH HOVER SCROLLBAR */}
            <SidebarContent className="
                gap-0 px-2 pt-2 overflow-y-auto 
                [&::-webkit-scrollbar]:w-1 
                [&::-webkit-scrollbar-track]:bg-transparent 
                [&::-webkit-scrollbar-thumb]:bg-transparent 
                hover:[&::-webkit-scrollbar-thumb]:bg-emerald-500/30 
                dark:hover:[&::-webkit-scrollbar-thumb]:bg-emerald-400/20 
                [&::-webkit-scrollbar-thumb]:rounded-full
                transition-all
            ">
                <SidebarGroup>
                    <NavMain items={mainNavItems} />
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel className="text-emerald-800/60 dark:text-emerald-400/50 font-bold text-[10px] uppercase tracking-[0.2em] px-3 py-2 flex items-center gap-2 group-data-[collapsible=icon]:opacity-0">
                        <div className="w-1 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400 opacity-80" />
                        Asset Management
                    </SidebarGroupLabel>
                    <NavMain items={inventoryNavItems} />
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel className="text-emerald-800/60 dark:text-emerald-400/50 font-bold text-[10px] uppercase tracking-[0.2em] px-3 py-2 flex items-center gap-2 group-data-[collapsible=icon]:opacity-0">
                        <div className="w-1 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400 opacity-80" />
                        Operations & Sales
                    </SidebarGroupLabel>
                    <NavMain items={salesNavItems} />
                </SidebarGroup>
            </SidebarContent>

            {/* FOOTER */}
            <SidebarFooter className="border-t border-emerald-500/10 dark:border-emerald-500/20 p-2 bg-emerald-500/[0.04] dark:bg-emerald-950/20">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}