import {
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import { type User } from '@/types';
import { Link, router } from '@inertiajs/react';
import { LogOut, Settings, Building2, Database, RefreshCw } from 'lucide-react';

interface UserMenuContentProps {
    user: User;
}

export function UserMenuContent({ user }: UserMenuContentProps) {
    const cleanup = useMobileNavigation();

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm bg-emerald-500/[0.03] dark:bg-emerald-500/[0.05]">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            
            <DropdownMenuSeparator className="bg-emerald-500/10" />
            
            <DropdownMenuGroup>
                {/* Personal Settings */}
                <DropdownMenuItem asChild>
                    <Link
                        className="block w-full focus:bg-emerald-500/[0.08] focus:text-emerald-900 dark:focus:text-emerald-100"
                        href={edit()}
                        as="button"
                        prefetch
                        onClick={cleanup}
                    >
                        <Settings className="mr-2 h-4 w-4 text-emerald-600/70 dark:text-emerald-400/70" />
                        Account Settings
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-emerald-500/10" />

            {/* --- MORAINECO SYSTEM SECTION --- */}
            <DropdownMenuLabel className="px-2 py-2 text-[10px] font-bold uppercase tracking-widest text-emerald-800/50 dark:text-emerald-400/40">
                System Management
            </DropdownMenuLabel>
            <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                    <Link 
                        className="block w-full focus:bg-emerald-500/[0.08] focus:text-emerald-900 dark:focus:text-emerald-100" 
                        href="/settings/center" 
                        as="button" 
                        onClick={cleanup}
                    >
                        <Building2 className="mr-2 h-4 w-4 text-emerald-600/70 dark:text-emerald-400/70" />
                        Center Information
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link 
                        className="block w-full focus:bg-emerald-500/[0.08] focus:text-emerald-900 dark:focus:text-emerald-100" 
                        href="/settings/backup" 
                        as="button" 
                        onClick={cleanup}
                    >
                        <Database className="mr-2 h-4 w-4 text-emerald-600/70 dark:text-emerald-400/70" />
                        Database & Backup
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link 
                        className="block w-full focus:bg-emerald-500/[0.08] focus:text-emerald-900 dark:focus:text-emerald-100" 
                        href="/settings/sync" 
                        as="button" 
                        onClick={cleanup}
                    >
                        <RefreshCw className="mr-2 h-4 w-4 text-emerald-600/70 dark:text-emerald-400/70" />
                        Offline Sync
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            {/* --------------------------------- */}

            <DropdownMenuSeparator className="bg-emerald-500/10" />
            
            <DropdownMenuItem asChild>
                <Link
                    className="block w-full text-red-600 focus:bg-red-50 focus:text-red-600 dark:focus:bg-red-950/30 transition-colors"
                    href={logout()}
                    as="button"
                    onClick={handleLogout}
                    data-test="logout-button"
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                </Link>
            </DropdownMenuItem>
        </>
    );
}