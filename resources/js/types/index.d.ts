import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

// --- AUTH & CORE ---

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
}

export interface Auth {
    user: User;
}

// --- INERTIA & UI ---

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

/**
 * Global PageProps for all Inertia responses
 */
export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: Auth;
    ziggy: {
        location: string;
        query: Record<string, string>;
    };
    flash: {
        message: string | null;
        error: string | null;
        success: string | null;
    };
};

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

// --- BUSINESS MODELS ---

export interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    company: string | null;
    address: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
    notes: string | null;
    created_at: string;
    updated_at: string;
    vehicles_count?: number;
}

export interface Vehicle {
    id: number;
    customer_id: number;
    make: string;
    model: string;
    year: number;
    license_plate: string;
    vin: string;
    engine_type: string | null;
    transmission: string | null;
    notes: string | null;
    created_at: string;
    updated_at: string;
    customer?: {
        id: number;
        name: string;
        email: string;
        phone: string;
    };
    calibrationJobs?: CalibrationJob[];
}

export interface Tool {
    certificate_number: any;
    id: number;
    name: string;
    type: 'torque_wrench' | 'caliper' | 'micrometer' | 'gauge' | 'scanner' | 'other';
    manufacturer: string;
    model: string;
    serial_number: string;
    range_min: number | null;
    range_max: number | null;
    unit: 'nm' | 'ft_lb' | 'mm' | 'inch' | 'psi' | 'bar' | 'other';
    accuracy: string | null;
    status: 'active' | 'inactive' | 'under_maintenance' | 'retired';
    calibration_frequency_days: number;
    last_calibration_date: string | null;
    next_calibration_date: string | null;
    location: string;
    notes: string | null;
    created_at: string;
    updated_at: string;
}

export interface Part {
    unit: string;
    id: number;
    part_number: string;
    name: string;
    description: string | null;
    category: 'engine' | 'transmission' | 'brake' | 'suspension' | 'electrical' | 'body' | 'other';
    manufacturer: string;
    vehicle_make: string | null;
    vehicle_model: string | null;
    vehicle_year_from: number | null;
    vehicle_year_to: number | null;
    oem_number: string | null;
    price: number;
    cost: number;
    stock_quantity: number;
    min_stock_level: number;
    max_stock_level: number;
    location: string;
    notes: string | null;
    created_at: string;
    updated_at: string;
}

export interface CalibrationJob {
    scheduled_date: boolean;
    type: string;
    technician: any;
    id: number;
    job_number: string;
    tool_id: number;
    technician_id: number;
    customer_id: number | null;
    vehicle_id: number | null;
    status: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'failed';
    calibration_date: string;
    due_date: string;
    completed_date: string | null;
    as_found_readings: Record<string, any> | null;
    as_left_readings: Record<string, any> | null;
    is_within_tolerance: boolean | null;
    certificate_number: string | null;
    notes: string | null;
    created_at: string;
    updated_at: string;
    tool?: Tool;
    customer?: Customer;
    vehicle?: Vehicle;
}

export interface Discount {
    id: number;
    name: string;
    code: string | null;
    type: 'percentage' | 'fixed' | 'buy_x_get_y' | 'free_shipping';
    value: number;
    applies_to: 'all' | 'category' | 'product' | 'customer' | 'order';
    applies_to_id: number | null;
    applies_to_details?: {
        type: string;
        ids?: number[];
        names?: string[];
    };
    min_purchase: number | null;
    max_discount: number | null;
    valid_from: string;
    valid_until: string | null;
    usage_limit: number | null;
    used_count: number;
    is_active: boolean;
    stackable?: boolean;
    created_by?: string;
    created_at: string;
    updated_at: string;
    // Computed properties
    status_badge?: {
        color: string;
        label: string;
    };
    type_label?: string;
    remaining_uses?: number | null;
    is_expired?: boolean;
    is_upcoming?: boolean;
    days_remaining?: number | null;
}

export interface InventoryTransaction {
    id: number;
    part_id: number;
    type: 'in' | 'out' | 'adjustment';
    quantity: number;
    unit_price: number | null;
    reference_type: string | null;
    reference_id: number | null;
    notes: string | null;
    created_at: string;
    updated_at: string;
    part?: Part;
}

// --- UTILITIES & SYSTEM ---

export interface ScheduleEvent {
    id: string;
    title: string;
    start: string;
    end?: string;
    backgroundColor?: string;
    borderColor?: string;
    extendedProps: {
        type: 'calibration' | 'due';
        job_number?: string;
        tool?: string;
        technician?: string;
        status?: string;
        url: string;
    };
}

export interface Report {
    id: number;
    name: string;
    type: 'calibration' | 'inventory' | 'customer' | 'financial';
    generated_at: string;
    date_range: {
        start: string;
        end: string;
    };
    url: string;
}

export interface Certificate {
    certificate_number: string;
    job_number: string;
    tool: {
        name: string;
        manufacturer: string;
        model: string;
        serial_number: string;
    };
    calibration_date: string;
    due_date: string;
    technician: string;
    readings: {
        as_found: Record<string, any>;
        as_left: Record<string, any>;
    };
    result: 'PASS' | 'FAIL';
    generated_at: string;
}

export interface Profile {
    name: string;
    email: string;
    role: 'admin' | 'manager' | 'technician';
    created_at: string;
    updated_at: string;
}

export interface Notification {
    id: number;
    type: 'low_stock' | 'calibration_due' | 'calibration_overdue' | 'job_assigned';
    data: Record<string, any>;
    read_at: string | null;
    created_at: string;
}

// --- RECEIPTS ---

export interface Receipt {
    id: number;
    receipt_number: string;
    type: 'sale' | 'service' | 'job' | 'estimate';
    status: 'draft' | 'pending' | 'completed' | 'paid' | 'cancelled' | 'refunded';
    date: string;
    customer_id: number;
    customer_name: string;
    total: number;
    subtotal: number;
    tax: number;
    discount: number;
    items_count: number;
    notes?: string;
    created_at: string;
    updated_at: string;
}

export interface ReceiptItem {
    id: number;
    receipt_id: number;
    item_type: 'part' | 'service' | 'tool';
    item_id: number;
    item_name: string;
    quantity: number;
    unit_price: number;
    total: number;
}

// --- DISCOUNTS EXTENDED TYPES ---

export interface DiscountUsage {
    id: number;
    discount_id: number;
    receipt_id: number;
    customer_id: number;
    amount_saved: number;
    used_at: string;
    discount?: Discount;
    receipt?: Receipt;
    customer?: Customer;
}

export interface DiscountStats {
    total_discounts: number;
    active_discounts: number;
    upcoming_discounts: number;
    expired_discounts: number;
    total_uses: number;
    total_savings: number;
    most_used_discount?: {
        id: number;
        name: string;
        code: string;
        uses: number;
    };
    top_saving_discount?: {
        id: number;
        name: string;
        code: string;
        savings: number;
    };
}

// --- DISCOUNTS FILTERS ---

export interface DiscountFilters {
    search?: string;
    type?: string;
    applies_to?: string;
    validity_status?: string;
    is_active?: boolean;
    min_value?: number;
    max_value?: number;
    date_from?: string;
    date_to?: string;
}