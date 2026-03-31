import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useState, FormEventHandler } from 'react';
import { ThemeToggle } from '@/components/theme-toggle'; 
import { Loader2, LockKeyhole, ShieldCheck, ArrowLeft, MailCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoginProps {
    status?: string;
}

export default function Login({ status }: LoginProps) {
    const [view, setView] = useState<'login' | 'forgot-password'>('login');

    const loginForm = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const resetForm = useForm({
        email: '',
    });

    const handleLoginSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        loginForm.post('/login');
    };

    const handleResetSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        resetForm.post('/forgot-password');
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-background selection:bg-emerald-500/30 selection:text-emerald-900 dark:selection:text-emerald-100 relative">
            <Head title={view === 'login' ? "Log in" : "Reset Password"} />

            <div className="absolute top-4 right-4 z-50">
                <ThemeToggle />
            </div>
            
            {/* Left Side: Branding / Immersive Image */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-950 p-12 text-white relative overflow-hidden border-r border-zinc-800">
                {/* Background Image Layer */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070')] opacity-40 bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-zinc-950/20 to-zinc-950/60" />
                
                {/* Top Brand Logo */}
                <div className="relative z-10 flex items-center gap-4">
                    <img 
                        src="/morainecodarknobackground.png" 
                        alt="Moraineco Logo" 
                        className="h-10 w-auto drop-shadow-2xl"
                    />
                    <div className="h-6 w-px bg-zinc-700" />
                    <span className="text-xl font-bold tracking-[0.2em] uppercase drop-shadow-md">
                        Moraineco CALIBRATION CENTER
                    </span>
                </div>

                {/* Bottom Value Prop */}
                <div className="relative z-10 max-w-md">
                    <div className="mb-6 flex items-center gap-2 text-emerald-400 drop-shadow-sm">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-xs font-bold uppercase tracking-widest">Certified Calibration Portal</span>
                    </div>
                    <blockquote className="space-y-2">
                        <p className="text-2xl font-light leading-relaxed text-zinc-100 drop-shadow-md">
                            &ldquo;Precision is the foundation of every great engineering achievement.&rdquo;
                        </p>
                        <footer className="text-sm text-emerald-400 font-medium">— Moraineco Quality Assurance</footer>
                    </blockquote>
                </div>
            </div>

            {/* Right Side: Form Container */}
            <div className="flex items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden">
                
                {/* DYNAMIC WATERMARK: Swaps based on system/theme class */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
                    {/* Light Theme Watermark */}
                    <img 
                        src="/morainecolightnobackground.png" 
                        alt="" 
                        className="w-[85%] max-w-none opacity-[0.04] grayscale block dark:hidden"
                    />
                    {/* Dark Theme Watermark */}
                    <img 
                        src="/Morainecofordarkbackground.png" 
                        alt="" 
                        className="w-[85%] max-w-none opacity-[0.06] grayscale hidden dark:block"
                    />
                </div>

                <div className="w-full max-w-sm space-y-8 animate-in fade-in zoom-in-95 duration-300 relative z-10">
                    
                    {/* Mobile Branding (Visible only on small screens) */}
                    <div className="lg:hidden flex flex-col items-center gap-2 mb-4">
                        <img 
                            src="/morainecodarknobackground.png" 
                            alt="Moraineco Logo" 
                            className="h-12 w-auto dark:hidden" 
                        />
                        <img 
                            src="/morainecolightnobackground.png" 
                            alt="Moraineco Logo" 
                            className="h-12 w-auto hidden dark:block" 
                        />
                    </div>

                    <div className="flex flex-col space-y-2 text-center lg:text-left">
                        <h1 className="text-3xl font-bold tracking-tight">
                            {view === 'login' ? 'Welcome back' : 'Reset Password'}
                        </h1>
                        <p className="text-sm text-muted-foreground italic">
                            {view === 'login' 
                                ? 'Log in to manage equipment and calibration certificates.' 
                                : 'Enter your email to receive a secure recovery link.'}
                        </p>
                    </div>

                    {status && (
                        <div className="p-4 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-medium border border-emerald-500/20 flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            {status}
                        </div>
                    )}

                    {view === 'login' ? (
                        <form onSubmit={handleLoginSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-2 group">
                                    <Label htmlFor="email" className="group-focus-within:text-emerald-600 transition-colors">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@moraineco.com"
                                        value={loginForm.data.email}
                                        className={cn(
                                            "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 focus-visible:ring-emerald-500 transition-all", 
                                            loginForm.errors.email && "border-destructive"
                                        )}
                                        onChange={(e) => loginForm.setData('email', e.target.value)}
                                        required
                                    />
                                    {loginForm.errors.email && <p className="text-xs text-destructive">{loginForm.errors.email}</p>}
                                </div>

                                <div className="space-y-2 group">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="group-focus-within:text-emerald-600 transition-colors">Password</Label>
                                        <button 
                                            type="button"
                                            onClick={() => setView('forgot-password')}
                                            className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-medium transition-colors"
                                        >
                                            Forgot password?
                                        </button>
                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={loginForm.data.password}
                                        className={cn(
                                            "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 focus-visible:ring-emerald-500 transition-all", 
                                            loginForm.errors.password && "border-destructive"
                                        )}
                                        onChange={(e) => loginForm.setData('password', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox 
                                    id="remember" 
                                    checked={loginForm.data.remember} 
                                    onCheckedChange={(checked) => loginForm.setData('remember', !!checked)}
                                    className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                                />
                                <label htmlFor="remember" className="text-sm cursor-pointer text-muted-foreground hover:text-foreground transition-colors">Keep me logged in</label>
                            </div>

                            <Button type="submit" className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 active:scale-[0.98] transition-all" disabled={loginForm.processing}>
                                {loginForm.processing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LockKeyhole className="mr-2 h-4 w-4" />}
                                Sign Into Dashboard
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleResetSubmit} className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-4">
                                <div className="space-y-2 group">
                                    <Label htmlFor="reset-email" className="group-focus-within:text-emerald-600 transition-colors">Work Email Address</Label>
                                    <Input
                                        id="reset-email"
                                        type="email"
                                        placeholder="name@moraineco.com"
                                        value={resetForm.data.email}
                                        className={cn(
                                            "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 focus-visible:ring-emerald-500", 
                                            resetForm.errors.email && "border-destructive"
                                        )}
                                        onChange={(e) => resetForm.setData('email', e.target.value)}
                                        required
                                        autoFocus
                                    />
                                    {resetForm.errors.email && <p className="text-xs text-destructive">{resetForm.errors.email}</p>}
                                </div>
                            </div>

                            <Button type="submit" className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 active:scale-[0.98] transition-all" disabled={resetForm.processing}>
                                {resetForm.processing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MailCheck className="mr-2 h-4 w-4" />}
                                Send Reset Link
                            </Button>

                            <button 
                                type="button"
                                onClick={() => setView('login')}
                                className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group"
                            >
                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back to login
                            </button>
                        </form>
                    )}

                    <p className="text-center text-sm text-muted-foreground pt-4">
                        Restricted Access. Need help?{' '}
                        <Link href="/support" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4">
                            Contact IT Support
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}