// types/discount.ts
import { Discount } from './index';

export interface DiscountWithExtras extends Discount {
    applies_to_details?: {
        type: string;
        ids?: number[];
        names?: string[];
    };
    minimum_purchase_amount?: number;
    maximum_discount_amount?: number;
    stackable?: boolean;
    created_by?: string;
    // Add these if they're in your original discount
    applies_to_id?: number | null;
    min_purchase?: number | null;
    max_discount?: number | null;
    valid_from?: string;
    valid_until?: string | null;
    usage_limit?: number | null;
    used_count?: number;
    is_active?: boolean;
    created_at?: string;
    updated_at?: string;
}