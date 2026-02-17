<?php

namespace App\Services;

use App\Models\Part;
use App\Models\InventoryTransaction;
use Illuminate\Support\Facades\DB;

class InventoryService
{
    /**
     * Process stock movement
     */
    public function processStockMovement(
        Part $part, 
        int $quantity, 
        string $type, 
        ?string $notes = null,
        ?string $referenceType = null,
        ?int $referenceId = null
    ): InventoryTransaction {
        return DB::transaction(function () use ($part, $quantity, $type, $notes, $referenceType, $referenceId) {
            // Validate quantity for outbound movements
            if ($type === 'out' && $part->stock_quantity < $quantity) {
                throw new \Exception("Insufficient stock for part {$part->part_number}");
            }
            
            // Create transaction
            $transaction = $part->inventoryTransactions()->create([
                'type' => $type,
                'quantity' => $quantity,
                'unit_price' => $part->cost,
                'reference_type' => $referenceType,
                'reference_id' => $referenceId,
                'notes' => $notes,
            ]);
            
            // Update stock
            if ($type === 'in') {
                $part->stock_quantity += $quantity;
            } elseif ($type === 'out') {
                $part->stock_quantity -= $quantity;
            }
            
            $part->save();
            
            // Check if stock is low
            if ($part->isLowStock()) {
                // You could trigger notifications here
                event(new \App\Events\LowStockDetected($part));
            }
            
            return $transaction;
        });
    }

    /**
     * Get inventory valuation
     */
    public function getInventoryValuation(): array
    {
        $parts = Part::all();
        
        return [
            'total_cost' => $parts->sum(fn($part) => $part->stock_quantity * $part->cost),
            'total_retail' => $parts->sum(fn($part) => $part->stock_quantity * $part->price),
            'potential_profit' => $parts->sum(fn($part) => $part->stock_quantity * ($part->price - $part->cost)),
            'total_items' => $parts->sum('stock_quantity'),
            'unique_parts' => $parts->count(),
            'low_stock_count' => $parts->filter->isLowStock()->count(),
        ];
    }

    /**
     * Generate reorder suggestions
     */
    public function generateReorderSuggestions(): array
    {
        $parts = Part::whereRaw('stock_quantity <= min_stock_level')->get();
        
        return $parts->map(function ($part) {
            $reorderQuantity = $part->max_stock_level - $part->stock_quantity;
            
            return [
                'part' => $part,
                'current_stock' => $part->stock_quantity,
                'min_level' => $part->min_stock_level,
                'max_level' => $part->max_stock_level,
                'suggested_order' => $reorderQuantity,
                'estimated_cost' => $reorderQuantity * $part->cost,
            ];
        })->toArray();
    }
}