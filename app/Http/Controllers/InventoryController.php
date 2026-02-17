<?php

namespace App\Http\Controllers;

use App\Models\Part;
use App\Models\InventoryTransaction;
use App\Services\InventoryService;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InventoryController extends Controller
{
    protected InventoryService $inventoryService;

    public function __construct(InventoryService $inventoryService)
    {
        $this->inventoryService = $inventoryService;
    }

    /**
     * Display inventory overview.
     */
    public function index(Request $request)
    {
        $query = Part::withCount('inventoryTransactions');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('part_number', 'like', "%{$search}%")
                  ->orWhere('name', 'like', "%{$search}%")
                  ->orWhere('manufacturer', 'like', "%{$search}%");
            });
        }

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        if ($request->has('stock_status')) {
            switch ($request->stock_status) {
                case 'low':
                    $query->whereRaw('stock_quantity <= min_stock_level');
                    break;
                case 'out':
                    $query->where('stock_quantity', '<=', 0);
                    break;
                case 'normal':
                    $query->whereRaw('stock_quantity > min_stock_level');
                    break;
            }
        }

        $parts = $query->orderBy('name')->paginate(15);
        
        // Get inventory summary
        $summary = [
            'total_parts' => Part::count(),
            'total_value' => Part::sum(DB::raw('stock_quantity * cost')),
            'low_stock_count' => Part::whereRaw('stock_quantity <= min_stock_level')->count(),
            'out_of_stock_count' => Part::where('stock_quantity', '<=', 0)->count(),
            'reorder_suggestions' => $this->inventoryService->generateReorderSuggestions(),
        ];

        return Inertia::render('Inventory/Index', [
            'parts' => $parts,
            'summary' => $summary,
            'filters' => $request->only(['search', 'category', 'stock_status']),
        ]);
    }

    /**
     * Show parts with low stock.
     */
    public function lowStock()
    {
        $parts = Part::whereRaw('stock_quantity <= min_stock_level')
            ->orderBy('stock_quantity')
            ->get();

        return Inertia::render('Inventory/LowStock', [
            'parts' => $parts,
            'total' => $parts->count(),
        ]);
    }

    /**
     * Adjust inventory stock.
     */
    public function adjust(Request $request)
    {
        $request->validate([
            'part_id' => 'required|exists:parts,id',
            'quantity' => 'required|integer',
            'type' => 'required|in:in,out,adjustment',
            'notes' => 'nullable|string',
            'reference_type' => 'nullable|string',
            'reference_id' => 'nullable|integer',
        ]);

        try {
            $part = Part::findOrFail($request->part_id);
            
            $transaction = $this->inventoryService->processStockMovement(
                $part,
                $request->quantity,
                $request->type,
                $request->notes,
                $request->reference_type,
                $request->reference_id
            );

            return redirect()->back()->with('success', 'Inventory adjusted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }

    /**
     * View transactions for a specific part.
     */
    public function partTransactions(Part $part)
    {
        $transactions = $part->inventoryTransactions()
            ->latest()
            ->paginate(20);

        return Inertia::render('Inventory/PartTransactions', [
            'part' => $part,
            'transactions' => $transactions,
        ]);
    }

    /**
     * View all inventory transactions.
     */
    public function transactions(Request $request)
    {
        $query = InventoryTransaction::with('part');

        if ($request->has('part_id')) {
            $query->where('part_id', $request->part_id);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        if ($request->has('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }

        if ($request->has('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }

        $transactions = $query->latest()->paginate(20);

        return Inertia::render('Inventory/Transactions', [
            'transactions' => $transactions,
            'filters' => $request->only(['part_id', 'type', 'date_from', 'date_to']),
        ]);
    }

    /**
     * Get inventory valuation.
     */
    public function valuation()
    {
        $valuation = $this->inventoryService->getInventoryValuation();
        
        $parts = Part::orderBy('name')
            ->get()
            ->map(function ($part) {
                return [
                    'id' => $part->id,
                    'name' => $part->name,
                    'part_number' => $part->part_number,
                    'stock' => $part->stock_quantity,
                    'cost' => $part->cost,
                    'value' => $part->stock_quantity * $part->cost,
                    'price' => $part->price,
                    'potential_value' => $part->stock_quantity * $part->price,
                ];
            });

        return Inertia::render('Inventory/Valuation', [
            'valuation' => $valuation,
            'parts' => $parts,
        ]);
    }
}