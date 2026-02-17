import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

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

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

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
    engine_type: string;
    transmission: string;
    notes: string | null;
    created_at: string;
    updated_at: string;
    customer?: Customer;
}

export interface Tool {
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
    type: 'percentage' | 'fixed';
    value: number;
    applies_to: 'all' | 'customer' | 'tool' | 'part' | 'service';
    applies_to_id: number | null;
    min_purchase: number | null;
    max_discount: number | null;
    valid_from: string;
    valid_until: string | null;
    usage_limit: number | null;
    used_count: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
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
