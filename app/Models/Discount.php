<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Discount extends Model
{
    use HasFactory;

    // Add this property to automatically include accessors in JSON
    protected $appends = [
        'type_label',
        'status_badge',
        'remaining_uses',
        'is_expired'
    ];

    protected $fillable = [
        'name',
        'code',
        'type',
        'value',
        'min_subtotal',
        'max_discount_amount',
        'start_date',
        'end_date',
        'usage_limit',
        'used_count',
        'is_active',
        'description'
    ];

    protected $casts = [
        'value' => 'decimal:2',
        'min_subtotal' => 'decimal:2',
        'max_discount_amount' => 'decimal:2',
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'usage_limit' => 'integer',
        'used_count' => 'integer',
        'is_active' => 'boolean',
    ];

    /**
     * Get the discount type label
     */
    protected function typeLabel(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->type === 'percentage') {
                    return "{$this->value}% Off";
                }
                return "$" . number_format($this->value, 2) . " Off";
            }
        );
    }

    /**
     * Get the status badge
     */
    protected function statusBadge(): Attribute
    {
        return Attribute::make(
            get: function () {
                if (!$this->is_active) {
                    return ['color' => 'gray', 'label' => 'Inactive'];
                }

                $now = now();
                if ($this->start_date && $now < $this->start_date) {
                    return ['color' => 'yellow', 'label' => 'Scheduled'];
                }
                if ($this->end_date && $now > $this->end_date) {
                    return ['color' => 'red', 'label' => 'Expired'];
                }
                if ($this->usage_limit && $this->used_count >= $this->usage_limit) {
                    return ['color' => 'orange', 'label' => 'Used Up'];
                }

                return ['color' => 'green', 'label' => 'Active'];
            }
        );
    }

    /**
     * Get remaining uses
     */
    protected function remainingUses(): Attribute
    {
        return Attribute::make(
            get: function () {
                if (!$this->usage_limit) {
                    return null;
                }
                return max(0, $this->usage_limit - $this->used_count);
            }
        );
    }

    /**
     * Check if discount is expired
     */
    protected function isExpired(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->end_date && now() > $this->end_date) {
                    return true;
                }
                if ($this->usage_limit && $this->used_count >= $this->usage_limit) {
                    return true;
                }
                return false;
            }
        );
    }

    /**
     * Calculate discount amount based on subtotal
     */
    public function calculateDiscount($subtotal)
    {
        // Check if discount is valid
        if (!$this->isValid($subtotal)) {
            return 0;
        }

        $discountAmount = 0;

        if ($this->type === 'percentage') {
            $discountAmount = $subtotal * ($this->value / 100);
        } else {
            $discountAmount = $this->value;
        }

        // Apply max discount limit if set
        if ($this->max_discount_amount && $discountAmount > $this->max_discount_amount) {
            $discountAmount = $this->max_discount_amount;
        }

        // Ensure discount doesn't exceed subtotal
        return min($discountAmount, $subtotal);
    }

    /**
     * Check if discount is valid to apply
     */
    public function isValid($subtotal = null)
    {
        // Check if active
        if (!$this->is_active) {
            return false;
        }

        // Check date range
        $now = now();
        if ($this->start_date && $now < $this->start_date) {
            return false;
        }
        if ($this->end_date && $now > $this->end_date) {
            return false;
        }

        // Check usage limit
        if ($this->usage_limit && $this->used_count >= $this->usage_limit) {
            return false;
        }

        // Check minimum subtotal if provided
        if ($subtotal !== null && $this->min_subtotal && $subtotal < $this->min_subtotal) {
            return false;
        }

        return true;
    }

    /**
     * Apply discount (increment usage count)
     */
    public function apply()
    {
        if ($this->usage_limit) {
            $this->increment('used_count');
        }
    }
}