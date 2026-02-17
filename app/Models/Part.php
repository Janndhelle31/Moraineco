<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Part extends Model
{
    use HasFactory;

    protected $fillable = [
        'part_number',
        'name',
        'description',
        'category',
        'manufacturer',
        'vehicle_make',
        'vehicle_model',
        'vehicle_year_from',
        'vehicle_year_to',
        'oem_number',
        'price',
        'cost',
        'stock_quantity',
        'min_stock_level',
        'max_stock_level',
        'location',
        'notes',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'cost' => 'decimal:2',
        'stock_quantity' => 'integer',
        'min_stock_level' => 'integer',
        'max_stock_level' => 'integer',
        'vehicle_year_from' => 'integer',
        'vehicle_year_to' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function inventoryTransactions(): HasMany
    {
        return $this->hasMany(InventoryTransaction::class);
    }

    public function isLowStock(): bool
    {
        return $this->stock_quantity <= $this->min_stock_level;
    }

    public function isOutOfStock(): bool
    {
        return $this->stock_quantity <= 0;
    }

    public function adjustStock(int $quantity, string $type, ?string $notes = null): InventoryTransaction
    {
        $transaction = $this->inventoryTransactions()->create([
            'type' => $type,
            'quantity' => $quantity,
            'unit_price' => $this->cost,
            'notes' => $notes,
        ]);

        if ($type === 'in') {
            $this->stock_quantity += $quantity;
        } elseif ($type === 'out') {
            $this->stock_quantity -= $quantity;
        } else {
            $this->stock_quantity = $quantity;
        }

        $this->save();

        return $transaction;
    }
}