import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useEffect } from 'react';
import {
    Receipt,
    CheckCircle2,
    Clock,
    Wrench,
    User,
    Car,
    Calendar,
    DollarSign,
    CreditCard,
    Building2,
    Hash,
    Truck,
    XCircle,
    AlertCircle,
} from 'lucide-react';

interface ReceiptItem {
    id: number;
    type: 'part' | 'service' | 'labor' | 'fee';
    description: string;
    sku?: string;
    quantity: number;
    unit_price: number;
    discount?: number;
    tax_rate?: number;
    total: number;
}

interface Props extends PageProps {
    receipt: {
        id: string | number;
        receipt_number: string;
        type: 'sale' | 'service' | 'job' | 'estimate';
        status: 'draft' | 'pending' | 'completed' | 'paid' | 'cancelled' | 'refunded';
        created_at: string;
        updated_at: string;
        paid_at?: string;
        due_date?: string;
        
        customer: {
            id: number;
            name: string;
            email: string;
            phone: string;
            company?: string;
            address?: string;
            city?: string;
            state?: string;
            zip?: string;
            tax_id?: string;
        };
        
        vehicle?: {
            id: number;
            make: string;
            model: string;
            year: number;
            license_plate: string;
            vin: string;
        };
        
        job?: {
            id: number;
            job_number: string;
            description: string;
            technician?: string;
            completed_at?: string;
        };
        
        items: ReceiptItem[];
        
        payment_method?: 'cash' | 'credit_card' | 'debit_card' | 'bank_transfer' | 'check' | 'other';
        payment_reference?: string;
        payment_notes?: string;
        
        subtotal: number;
        discount_total: number;
        tax_total: number;
        shipping_total?: number;
        total: number;
        amount_paid: number;
        balance_due: number;
        
        notes?: string;
        terms?: string;
        
        business: {
            name: string;
            address: string;
            city: string;
            state: string;
            zip: string;
            phone: string;
            email: string;
            website?: string;
            tax_id?: string;
            logo?: string;
        };
    };
}

const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

const STATUS_CONFIG = {
    draft: { label: 'Draft', color: '#64748b', icon: Clock },
    pending: { label: 'Pending', color: '#f59e0b', icon: Clock },
    completed: { label: 'Completed', color: '#3b82f6', icon: CheckCircle2 },
    paid: { label: 'Paid', color: '#10b981', icon: CheckCircle2 },
    cancelled: { label: 'Cancelled', color: '#f43f5e', icon: XCircle },
    refunded: { label: 'Refunded', color: '#a855f7', icon: AlertCircle },
};

export default function ReceiptPrint({ receipt }: Props) {
    // Auto-trigger print when component mounts
    useEffect(() => {
        window.print();
    }, []);

    const getStatusColor = (status: string) => {
        return STATUS_CONFIG[status as keyof typeof STATUS_CONFIG]?.color || '#64748b';
    };

    return (
        <>
            <Head title={`Receipt ${receipt.receipt_number}`} />
            
            {/* Print-only styles */}
            <style>{`
                @page {
                    size: letter;
                    margin: 0.5in;
                }
                
                body {
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    line-height: 1.5;
                    color: #1a1a1a;
                    background: white;
                    margin: 0;
                    padding: 20px;
                }
                
                .receipt-container {
                    max-width: 800px;
                    margin: 0 auto;
                    background: white;
                }
                
                .header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 30px;
                    padding-bottom: 20px;
                    border-bottom: 2px solid #e5e7eb;
                }
                
                .business-info {
                    flex: 1;
                }
                
                .business-name {
                    font-size: 24px;
                    font-weight: bold;
                    color: #2563eb;
                    margin: 0 0 8px 0;
                }
                
                .business-details {
                    font-size: 12px;
                    color: #4b5563;
                    margin: 2px 0;
                }
                
                .receipt-info {
                    text-align: right;
                }
                
                .receipt-title {
                    font-size: 20px;
                    font-weight: bold;
                    color: #2563eb;
                    margin: 0 0 8px 0;
                }
                
                .receipt-number {
                    font-size: 16px;
                    font-weight: 600;
                    margin: 4px 0;
                }
                
                .receipt-date {
                    font-size: 12px;
                    color: #4b5563;
                    margin: 2px 0;
                }
                
                .status-badge {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 9999px;
                    font-size: 12px;
                    font-weight: 500;
                    margin-top: 8px;
                    color: white;
                }
                
                .section-title {
                    font-size: 16px;
                    font-weight: 600;
                    margin: 20px 0 12px 0;
                    padding-bottom: 6px;
                    border-bottom: 1px solid #e5e7eb;
                }
                
                .info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin-bottom: 20px;
                }
                
                .info-block {
                    background: #f9fafb;
                    padding: 12px;
                    border-radius: 6px;
                }
                
                .info-label {
                    font-size: 12px;
                    color: #4b5563;
                    margin: 0 0 4px 0;
                }
                
                .info-value {
                    font-size: 14px;
                    font-weight: 500;
                    margin: 0;
                }
                
                .items-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                    font-size: 12px;
                }
                
                .items-table th {
                    background: #f3f4f6;
                    padding: 10px 8px;
                    text-align: left;
                    font-weight: 600;
                    border-bottom: 1px solid #d1d5db;
                }
                
                .items-table td {
                    padding: 8px;
                    border-bottom: 1px solid #e5e7eb;
                }
                
                .items-table tr:last-child td {
                    border-bottom: none;
                }
                
                .text-right {
                    text-align: right;
                }
                
                .font-mono {
                    font-family: 'Courier New', monospace;
                }
                
                .totals {
                    display: flex;
                    justify-content: flex-end;
                    margin: 20px 0;
                }
                
                .totals-box {
                    width: 250px;
                }
                
                .total-row {
                    display: flex;
                    justify-content: space-between;
                    padding: 4px 0;
                    font-size: 13px;
                }
                
                .grand-total {
                    font-size: 16px;
                    font-weight: bold;
                    border-top: 2px solid #000;
                    padding-top: 8px;
                    margin-top: 8px;
                }
                
                .payment-info {
                    background: #f9fafb;
                    padding: 12px;
                    border-radius: 6px;
                    margin: 20px 0;
                }
                
                .notes {
                    margin: 20px 0;
                    padding: 12px;
                    background: #f9fafb;
                    border-radius: 6px;
                    font-size: 12px;
                }
                
                .footer {
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #e5e7eb;
                    text-align: center;
                    font-size: 11px;
                    color: #4b5563;
                }
                
                .no-print {
                    display: none;
                }
                
                @media print {
                    body {
                        padding: 0;
                    }
                }
            `}</style>

            <div className="receipt-container">
                {/* Header */}
                <div className="header">
                    <div className="business-info">
                        {receipt.business.logo ? (
                            <img 
                                src={receipt.business.logo} 
                                alt={receipt.business.name} 
                                style={{ height: '50px', marginBottom: '8px' }}
                            />
                        ) : (
                            <div className="business-name">{receipt.business.name}</div>
                        )}
                        <div className="business-details">{receipt.business.address}</div>
                        <div className="business-details">
                            {receipt.business.city}, {receipt.business.state} {receipt.business.zip}
                        </div>
                        <div className="business-details">Phone: {receipt.business.phone}</div>
                        <div className="business-details">Email: {receipt.business.email}</div>
                        {receipt.business.tax_id && (
                            <div className="business-details">Tax ID: {receipt.business.tax_id}</div>
                        )}
                    </div>
                    
                    <div className="receipt-info">
                        <div className="receipt-title">
                            {receipt.type === 'sale' ? 'SALES RECEIPT' : 
                             receipt.type === 'service' ? 'SERVICE RECEIPT' :
                             receipt.type === 'job' ? 'JOB RECEIPT' : 'ESTIMATE'}
                        </div>
                        <div className="receipt-number">#{receipt.receipt_number}</div>
                        <div className="receipt-date">Date: {formatDate(receipt.created_at)}</div>
                        {receipt.paid_at && (
                            <div className="receipt-date">Paid: {formatDate(receipt.paid_at)}</div>
                        )}
                        {receipt.due_date && (
                            <div className="receipt-date">Due: {formatDate(receipt.due_date)}</div>
                        )}
                        <div 
                            className="status-badge" 
                            style={{ backgroundColor: getStatusColor(receipt.status) }}
                        >
                            {receipt.status.toUpperCase()}
                        </div>
                    </div>
                </div>

                {/* Customer & Vehicle Info */}
                <div className="info-grid">
                    <div className="info-block">
                        <div className="info-label">CUSTOMER INFORMATION</div>
                        <div className="info-value">{receipt.customer.name}</div>
                        {receipt.customer.company && (
                            <div className="info-value" style={{ fontSize: '12px', color: '#4b5563' }}>
                                {receipt.customer.company}
                            </div>
                        )}
                        <div style={{ marginTop: '8px' }}>
                            <div className="info-label">Email</div>
                            <div className="info-value" style={{ fontSize: '12px' }}>{receipt.customer.email}</div>
                        </div>
                        <div style={{ marginTop: '4px' }}>
                            <div className="info-label">Phone</div>
                            <div className="info-value" style={{ fontSize: '12px' }}>{receipt.customer.phone}</div>
                        </div>
                        {receipt.customer.address && (
                            <div style={{ marginTop: '4px' }}>
                                <div className="info-label">Address</div>
                                <div className="info-value" style={{ fontSize: '12px' }}>
                                    {receipt.customer.address}<br />
                                    {receipt.customer.city}, {receipt.customer.state} {receipt.customer.zip}
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        {receipt.vehicle && (
                            <div className="info-block" style={{ marginBottom: '12px' }}>
                                <div className="info-label">VEHICLE INFORMATION</div>
                                <div className="info-value">
                                    {receipt.vehicle.year} {receipt.vehicle.make} {receipt.vehicle.model}
                                </div>
                                <div style={{ marginTop: '4px' }}>
                                    <div className="info-label">License Plate</div>
                                    <div className="info-value" style={{ fontSize: '12px' }}>
                                        {receipt.vehicle.license_plate}
                                    </div>
                                </div>
                                <div style={{ marginTop: '4px' }}>
                                    <div className="info-label">VIN</div>
                                    <div className="info-value" style={{ fontSize: '11px', fontFamily: 'monospace' }}>
                                        {receipt.vehicle.vin}
                                    </div>
                                </div>
                            </div>
                        )}

                        {receipt.job && (
                            <div className="info-block">
                                <div className="info-label">JOB INFORMATION</div>
                                <div className="info-value">Job #{receipt.job.job_number}</div>
                                <div className="info-value" style={{ fontSize: '12px', marginTop: '4px' }}>
                                    {receipt.job.description}
                                </div>
                                {receipt.job.technician && (
                                    <div style={{ marginTop: '4px' }}>
                                        <span className="info-label">Technician: </span>
                                        <span style={{ fontSize: '12px' }}>{receipt.job.technician}</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Items Table */}
                <div className="section-title">ITEMS</div>
                <table className="items-table">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>SKU</th>
                            <th className="text-right">Qty</th>
                            <th className="text-right">Unit Price</th>
                            <th className="text-right">Discount</th>
                            <th className="text-right">Tax</th>
                            <th className="text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {receipt.items.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    {item.description}
                                    <div style={{ fontSize: '10px', color: '#6b7280' }}>
                                        {item.type}
                                    </div>
                                </td>
                                <td className="font-mono">{item.sku || '-'}</td>
                                <td className="text-right">{item.quantity}</td>
                                <td className="text-right">{formatCurrency(item.unit_price)}</td>
                                <td className="text-right">
                                    {item.discount ? `${item.discount}%` : '-'}
                                </td>
                                <td className="text-right">
                                    {item.tax_rate ? `${item.tax_rate}%` : '-'}
                                </td>
                                <td className="text-right font-medium">
                                    {formatCurrency(item.total)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="totals">
                    <div className="totals-box">
                        <div className="total-row">
                            <span>Subtotal:</span>
                            <span>{formatCurrency(receipt.subtotal)}</span>
                        </div>
                        {receipt.discount_total > 0 && (
                            <div className="total-row">
                                <span>Discount:</span>
                                <span style={{ color: '#d97706' }}>
                                    -{formatCurrency(receipt.discount_total)}
                                </span>
                            </div>
                        )}
                        {receipt.shipping_total && receipt.shipping_total > 0 && (
                            <div className="total-row">
                                <span>Shipping:</span>
                                <span>{formatCurrency(receipt.shipping_total)}</span>
                            </div>
                        )}
                        <div className="total-row">
                            <span>Tax:</span>
                            <span>{formatCurrency(receipt.tax_total)}</span>
                        </div>
                        <div className="total-row grand-total">
                            <span>Total:</span>
                            <span>{formatCurrency(receipt.total)}</span>
                        </div>
                        <div className="total-row" style={{ marginTop: '8px' }}>
                            <span>Amount Paid:</span>
                            <span style={{ color: '#10b981' }}>{formatCurrency(receipt.amount_paid)}</span>
                        </div>
                        {receipt.balance_due > 0 && (
                            <div className="total-row" style={{ color: '#d97706', fontWeight: '500' }}>
                                <span>Balance Due:</span>
                                <span>{formatCurrency(receipt.balance_due)}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Payment Info */}
                {receipt.payment_method && (
                    <div className="payment-info">
                        <div style={{ fontWeight: '600', marginBottom: '8px' }}>PAYMENT INFORMATION</div>
                        <div style={{ display: 'flex', gap: '20px', fontSize: '12px' }}>
                            <div>
                                <span style={{ color: '#4b5563' }}>Method: </span>
                                <span style={{ textTransform: 'capitalize' }}>
                                    {receipt.payment_method.replace('_', ' ')}
                                </span>
                            </div>
                            {receipt.payment_reference && (
                                <div>
                                    <span style={{ color: '#4b5563' }}>Reference: </span>
                                    <span>{receipt.payment_reference}</span>
                                </div>
                            )}
                        </div>
                        {receipt.payment_notes && (
                            <div style={{ marginTop: '4px', fontSize: '11px', color: '#4b5563' }}>
                                {receipt.payment_notes}
                            </div>
                        )}
                    </div>
                )}

                {/* Notes & Terms */}
                {(receipt.notes || receipt.terms) && (
                    <div className="notes">
                        {receipt.notes && (
                            <>
                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>Notes:</div>
                                <div style={{ fontSize: '11px' }}>{receipt.notes}</div>
                            </>
                        )}
                        {receipt.terms && (
                            <>
                                {receipt.notes && <div style={{ marginTop: '8px' }} />}
                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>Terms:</div>
                                <div style={{ fontSize: '11px' }}>{receipt.terms}</div>
                            </>
                        )}
                    </div>
                )}

                {/* Footer */}
                <div className="footer">
                    <div>Thank you for your business!</div>
                    <div style={{ marginTop: '4px' }}>
                        This is a computer-generated receipt. No signature required.
                    </div>
                    {receipt.business.website && (
                        <div style={{ marginTop: '4px' }}>{receipt.business.website}</div>
                    )}
                </div>
            </div>
        </>
    );
}