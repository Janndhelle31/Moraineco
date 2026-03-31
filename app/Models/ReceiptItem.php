<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReceiptItem extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'receipt_items';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'receipt_id',
        'type',
        'part_id',
        'service_id',
        'description',
        'sku',
        'quantity',
        'unit_price',
        'discount_percentage',
        'discount_amount',
        'tax_rate',
        'tax_amount',
        'total',
        'metadata',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'quantity' => 'integer',
        'unit_price' => 'decimal:2',
        'discount_percentage' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'tax_rate' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
        'metadata' => 'array',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($item) {
            // Calculate discount amount
            if ($item->discount_percentage > 0) {
                $item->discount_amount = ($item->unit_price * $item->discount_percentage / 100) * $item->quantity;
            }
            
            // Calculate tax amount
            $subtotal = ($item->unit_price * $item->quantity) - $item->discount_amount;
            if ($item->tax_rate > 0) {
                $item->tax_amount = $subtotal * $item->tax_rate / 100;
            }
            
            // Calculate total
            $item->total = $subtotal + $item->tax_amount;
        });

        static::created(function ($item) {
            $item->receipt->recalculateTotals();
        });

        static::updated(function ($item) {
            $item->receipt->recalculateTotals();
        });

        static::deleted(function ($item) {
            $item->receipt->recalculateTotals();
        });
    }

    /**
     * Get the receipt that owns the item.
     */
    public function receipt(): BelongsTo
    {
        return $this->belongsTo(Receipt::class);
    }

    /**
     * Get the part associated with the item.
     */
    public function part(): BelongsTo
    {
        return $this->belongsTo(Part::class);
    }
}