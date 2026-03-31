// // Components
// import { login } from '@/routes';
// import { email } from '@/routes/password';
// import { Form, Head } from '@inertiajs/react';
// import { Loader2, MailCheck } from 'lucide-react'; // Swapped for consistency

// import InputError from '@/components/input-error';
// import TextLink from '@/components/text-link';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import AuthLayout from '@/layouts/auth-layout';
// import { cn } from '@/lib/utils';

// export default function ForgotPassword({ status }: { status?: string }) {
//     return (
//         <AuthLayout
//             title="Password Recovery"
//             description="Enter your email to receive a secure password reset link"
//         >
//             <Head title="Forgot password" />

//             {status && (
//                 <div className="mb-6 p-4 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-medium border border-emerald-500/20 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
//                     <MailCheck className="h-4 w-4" />
//                     {status}
//                 </div>
//             )}

//             <div className="space-y-6">
//                 <Form {...email.form()}>
//                     {({ processing, errors }) => (
//                         <>
//                             <div className="grid gap-2 group">
//                                 <Label 
//                                     htmlFor="email" 
//                                     className="group-focus-within:text-emerald-600 dark:group-focus-within:text-emerald-400 transition-colors"
//                                 >
//                                     Email address
//                                 </Label>
//                                 <Input
//                                     id="email"
//                                     type="email"
//                                     name="email"
//                                     autoComplete="off"
//                                     autoFocus
//                                     placeholder="name@moraineco.com"
//                                     className={cn(
//                                         "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 transition-all focus-visible:ring-emerald-500 focus-visible:border-emerald-500",
//                                         errors.email && "border-destructive focus-visible:ring-destructive"
//                                     )}
//                                 />

//                                 <InputError message={errors.email} />
//                             </div>

//                             <div className="my-6">
//                                 <Button
//                                     className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98]"
//                                     disabled={processing}
//                                     data-test="email-password-reset-link-button"
//                                 >
//                                     {processing ? (
//                                         <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                     ) : null}
//                                     {processing ? 'Sending Link...' : 'Send Reset Link'}
//                                 </Button>
//                             </div>
//                         </>
//                     )}
//                 </Form>

//                 <div className="text-center text-sm text-muted-foreground">
//                     <span>Remember your password? </span>
//                     <TextLink 
//                         href={login()} 
//                         className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline underline-offset-4"
//                     >
//                         Return to log in
//                     </TextLink>
//                 </div>
//             </div>
//         </AuthLayout>
//     );
// }