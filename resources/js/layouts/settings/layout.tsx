import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn, isSameUrl, resolveUrl } from '@/lib/utils';
import { edit as editProfile } from '@/routes/profile';
import { show as showTwoFactor } from '@/routes/two-factor';
import { edit as editPassword } from '@/routes/user-password';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { 
    User, 
    Lock, 
    Palette, 
    ShieldCheck, 
    Database, 
    FileBadge, 
    Building2,
    HardDriveDownload
} from 'lucide-react';
import { type PropsWithChildren } from 'react';

const sidebarNavItems: NavItem[] = [
    { title: 'Profile', href: editProfile(), icon: User },
    { title: 'Password', href: editPassword(), icon: Lock },
    
    // System Section
    { title: 'Center Information', href: '/settings/center', icon: Building2 },
    { title: 'Certificate Templates', href: '/settings/certificates', icon: FileBadge },
    { title: 'Database & Backup', href: '/settings/backup', icon: Database },
    { title: 'Offline Sync', href: '/settings/sync', icon: HardDriveDownload },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    if (typeof window === 'undefined') return null;

    const currentPath = window.location.pathname;

    return (
        <div className="px-4 py-6">
            <Heading
                title="Settings"
                description="Manage your profile, center certificates, and offline system data"
            />

            <div className="mt-6 flex flex-col lg:flex-row lg:space-x-12">
                <aside className="w-full lg:w-64">
                    <nav className="flex flex-col space-y-1">
                        {sidebarNavItems.map((item, index) => {
                            const Icon = item.icon;
                            const isActive = isSameUrl(currentPath, resolveUrl(item.href));
                            const isSystemSection = item.title === 'Center Information';

                            return (
                                <div key={`${resolveUrl(item.href)}-${index}`}>
                                    {isSystemSection && (
                                        <div className="px-3 py-4">
                                            {/* Updated: System Settings Label to match Sidebar Style */}
                                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800/50 dark:text-emerald-400/40">
                                                System Settings
                                            </p>
                                        </div>
                                    )}
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        asChild
                                        className={cn(
                                            'w-full justify-start gap-2 transition-all duration-200', 
                                            isActive 
                                                ? 'bg-emerald-500/[0.08] font-semibold text-emerald-700 dark:text-emerald-400 dark:bg-emerald-500/[0.12] hover:bg-emerald-500/[0.12]' 
                                                : 'text-zinc-500 hover:text-emerald-600 hover:bg-emerald-500/[0.04] dark:text-zinc-400 dark:hover:text-emerald-400'
                                        )}
                                    >
                                        <Link href={item.href}>
                                            {Icon && (
                                                <Icon className={cn(
                                                    "h-4 w-4 shrink-0 transition-colors",
                                                    isActive ? "text-emerald-600 dark:text-emerald-400" : "opacity-70"
                                                )} />
                                            )}
                                            <span className="truncate">{item.title}</span>
                                        </Link>
                                    </Button>
                                </div>
                            );
                        })}
                    </nav>
                </aside>

                <Separator className="my-6 lg:hidden bg-emerald-500/10" />

                <div className="flex-1 lg:max-w-4xl">
                    <section className="space-y-6">
                        {/* Updated: Border color and soft glow for the settings card */}
                        <div className="rounded-xl border border-emerald-500/10 bg-card p-6 shadow-sm transition-all dark:bg-zinc-950/20">
                            {children}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}