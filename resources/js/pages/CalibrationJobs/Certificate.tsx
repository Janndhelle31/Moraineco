import { Head, Link } from '@inertiajs/react';
import { PageProps, CalibrationJob, Tool, User, Customer } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Download, Printer, CheckCircle, Award } from 'lucide-react';
import { useRef } from 'react';

interface CertificateProps extends PageProps {
    job: CalibrationJob & {
        tool: Tool;
        technician: User;
        customer?: Customer;
    };
    certificate: {
        certificate_number: string;
        generated_at: string;
    };
}

export default function Certificate({ job, certificate }: CertificateProps) {
    const certificateRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (printWindow && certificateRef.current) {
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Calibration Certificate - ${job.job_number}</title>
                        <style>
                            body { font-family: Arial, sans-serif; padding: 40px; }
                            .certificate { max-width: 800px; margin: 0 auto; }
                            .header { text-align: center; margin-bottom: 30px; }
                            .title { font-size: 24px; font-weight: bold; color: #2563eb; }
                            .content { margin: 20px 0; }
                            .field { margin: 10px 0; }
                            .label { font-weight: bold; }
                            .signature { margin-top: 50px; }
                            .footer { margin-top: 30px; font-size: 12px; color: #666; }
                        </style>
                    </head>
                    <body>
                        ${certificateRef.current.innerHTML}
                    </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        }
    };

    return (
        <AppLayout>
            <Head title={`Certificate - ${job.job_number}`} />

            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href={`/calibration/jobs/${job.id}`}>
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <h2 className="text-3xl font-bold tracking-tight">Calibration Certificate</h2>
                    </div>
                    <div className="flex space-x-2">
                        <Button variant="outline" onClick={handlePrint}>
                            <Printer className="mr-2 h-4 w-4" />
                            Print
                        </Button>
                        <Button>
                            <Download className="mr-2 h-4 w-4" />
                            Download PDF
                        </Button>
                    </div>
                </div>

                <Card className="border-2">
                    <CardContent className="p-8" ref={certificateRef}>
                        <div className="certificate">
                            {/* Header */}
                            <div className="text-center mb-8">
                                <Award className="h-16 w-16 mx-auto text-blue-600 mb-2" />
                                <h1 className="text-3xl font-bold text-blue-600">CERTIFICATE OF CALIBRATION</h1>
                                <p className="text-gray-500">Certificate No: {certificate.certificate_number}</p>
                            </div>

                            {/* Body */}
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Issue Date</p>
                                        <p className="font-medium">{new Date(certificate.generated_at).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Job Number</p>
                                        <p className="font-medium">{job.job_number}</p>
                                    </div>
                                </div>

                                <div className="border-t pt-4">
                                    <h2 className="font-bold mb-2">Tool Information</h2>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                            <span className="text-gray-500">Name:</span> {job.tool.name}
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Manufacturer:</span> {job.tool.manufacturer}
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Model:</span> {job.tool.model}
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Serial Number:</span> {job.tool.serial_number}
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t pt-4">
                                    <h2 className="font-bold mb-2">Calibration Details</h2>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                            <span className="text-gray-500">Calibration Date:</span> {new Date(job.calibration_date).toLocaleDateString()}
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Due Date:</span> {new Date(job.due_date).toLocaleDateString()}
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Technician:</span> {job.technician.name}
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Result:</span> 
                                            <span className={job.is_within_tolerance ? 'text-green-600' : 'text-red-600'}>
                                                {job.is_within_tolerance ? ' PASS' : ' FAIL'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {job.as_found_readings && (
                                    <div className="border-t pt-4">
                                        <h2 className="font-bold mb-2">Readings</h2>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-sm text-gray-500 mb-1">As Found:</p>
                                                <pre className="text-xs bg-gray-50 p-2 rounded">
                                                    {JSON.stringify(job.as_found_readings, null, 2)}
                                                </pre>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 mb-1">As Left:</p>
                                                <pre className="text-xs bg-gray-50 p-2 rounded">
                                                    {JSON.stringify(job.as_left_readings, null, 2)}
                                                </pre>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Signature */}
                                <div className="border-t pt-8 mt-8">
                                    <div className="flex justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500">Technician Signature</p>
                                            <div className="mt-6 border-b w-48"></div>
                                            <p className="text-sm mt-1">{job.technician.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Authorized Signature</p>
                                            <div className="mt-6 border-b w-48"></div>
                                            <p className="text-sm mt-1">Quality Manager</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="border-t mt-8 pt-4 text-center text-xs text-gray-400">
                                    <p>This certificate is issued in accordance with the laboratory's terms and conditions.</p>
                                    <p>The results reported herein apply only to the item calibrated.</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}