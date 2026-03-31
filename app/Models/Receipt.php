<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Receipt extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'receipt_number',
        'type',
        'status',
        'customer_id',
        'customer_name',
        'customer_email',
        'customer_phone',
        'customer_company',
        'customer_address',
        'customer_city',
        'customer_state',
        'customer_zip',
        'customer_tax_id',
        'vehicle_id',
        'job_id',
        'user_id',
        'receipt_date',
        'paid_at',
        'due_date',
        'subtotal',
        'discount_total',
        'tax_total',
        'shipping_total',
        'total',
        'amount_paid',
        'balance_due',
        'payment_method',
        'payment_reference',
        'payment_notes',
        'notes',
        'terms',
        'business_name',
        'business_address',
        'business_city',
        'business_state',
        'business_zip',
        'business_phone',
        'business_email',
        'business_website',
        'business_tax_id',
        'business_logo',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'receipt_date' => 'datetime',
        'paid_at' => 'datetime',
        'due_date' => 'datetime',
        'subtotal' => 'decimal:2',
        'discount_total' => 'decimal:2',
        'tax_total' => 'decimal:2',
        'shipping_total' => 'decimal:2',
        'total' => 'decimal:2',
        'amount_paid' => 'decimal:2',
        'balance_due' => 'decimal:2',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($receipt) {
            if (empty($receipt->receipt_number)) {
                $receipt->receipt_number = static::generateReceiptNumber($receipt->type);
            }
            
            // Calculate balance due
            $receipt->balance_due = $receipt->total - $receipt->amount_paid;
        });

        static::updating(function ($receipt) {
            // Recalculate balance due on update
            $receipt->balance_due = $receipt->total - $receipt->amount_paid;
            
            // Auto update status based on payment
            if ($receipt->balance_due <= 0 && $receipt->total > 0) {
                $receipt->status = 'paid';
                if (empty($receipt->paid_at)) {
                    $receipt->paid_at = now();
                }
            } elseif ($receipt->balance_due < $receipt->total && $receipt->amount_paid > 0) {
                $receipt->status = 'pending'; // Partially paid
            }
        });
    }

    /**
     * Generate a unique receipt number.
     */
    public static function generateReceiptNumber(string $type): string
    {
        $prefix = match($type) {
            'sale' => 'SALE',
            'service' => 'SRV',
            'job' => 'JOB',
            'estimate' => 'EST',
            default => 'RCT',
        };

        $year = date('Y');
        $month = date('m');
        
        // Get the last receipt number for this type and month
        $lastReceipt = static::where('receipt_number', 'like', "{$prefix}-{$year}{$month}-%")
            ->orderBy('id', 'desc')
            ->first();

        if ($lastReceipt) {
            $lastNumber = intval(substr($lastReceipt->receipt_number, -4));
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return "{$prefix}-{$year}{$month}-{$newNumber}";
    }

    /**
     * Get the customer that owns the receipt.
     */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    /**
     * Get the vehicle associated with the receipt.
     */
    public function vehicle(): BelongsTo
    {
        return $this->belongsTo(Vehicle::class);
    }

    /**
     * Get the job associated with the receipt.
     */
    public function job(): BelongsTo
    {
        return $this->belongsTo(CalibrationJob::class, 'job_id');
    }

    /**
     * Get the user who created the receipt.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the items for the receipt.
     */
    public function items(): HasMany
    {
        return $this->hasMany(ReceiptItem::class);
    }

    /**
     * Get the payments for the receipt.
     */
    public function payments(): HasMany
    {
        return $this->hasMany(ReceiptPayment::class);
    }

    /**
     * Check if receipt is paid in full.
     */
    public function isPaid(): bool
    {
        return $this->balance_due <= 0;
    }

    /**
     * Check if receipt is overdue.
     */
    public function isOverdue(): bool
    {
        return $this->due_date && now()->gt($this->due_date) && $this->balance_due > 0;
    }

    public function recalculateTotals()
{
    $items = $this->items;
    
    $this->subtotal = $items->sum(function ($item) {
        return $item->unit_price * $item->quantity;
    });
    
    $this->discount_total = $items->sum('discount_amount');
    $this->tax_total = $items->sum('tax_amount');
    $this->total = $items->sum('total');
    
    $totalPaid = $this->payments()->sum('amount');
    $this->amount_paid = $totalPaid;
    $this->balance_due = $this->total - $totalPaid;
    
    $this->saveQuietly();
}

    /**
     * Get the receipt status with color for UI.
     */
    public function getStatusDisplayAttribute(): array
    {
        return match($this->status) {
            'paid' => ['label' => 'Paid', 'color' => 'emerald', 'icon' => 'check-circle'],
            'pending' => ['label' => 'Pending', 'color' => 'amber', 'icon' => 'clock'],
            'draft' => ['label' => 'Draft', 'color' => 'slate', 'icon' => 'file'],
            'completed' => ['label' => 'Completed', 'color' => 'blue', 'icon' => 'check'],
            'cancelled' => ['label' => 'Cancelled', 'color' => 'rose', 'icon' => 'x'],
            'refunded' => ['label' => 'Refunded', 'color' => 'purple', 'icon' => 'rotate-ccw'],
            default => ['label' => ucfirst($this->status), 'color' => 'gray', 'icon' => 'help-circle'],
        };
    }
}