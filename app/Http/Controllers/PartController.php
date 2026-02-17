<?php

namespace App\Http\Controllers;

use App\Models\Part;
use App\Models\InventoryTransaction;
use App\Http\Requests\PartRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class PartController extends Controller
{
    public function index(Request $request)
    {
        $query = Part::query();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('part_number', 'like', "%{$search}%")
                  ->orWhere('name', 'like', "%{$search}%")
                  ->orWhere('manufacturer', 'like', "%{$search}%")
                  ->orWhere('oem_number', 'like', "%{$search}%");
            });
        }

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        $parts = $query->orderBy('name')->paginate(10);

        return Inertia::render('Parts/Index', [
            'parts' => $parts,
            'filters' => $request->only(['search', 'category']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Parts/Create');
    }

    public function store(PartRequest $request)
    {
        Part::create($request->validated());

        return redirect()->route('parts.index')
            ->with('success', 'Part created successfully.');
    }

    public function show(Part $part)
    {
        $part->load(['inventoryTransactions' => function ($query) {
            $query->latest()->limit(10);
        }]);

        return Inertia::render('Parts/Show', [
            'part' => $part,
        ]);
    }

    public function edit(Part $part)
    {
        return Inertia::render('Parts/Edit', [
            'part' => $part,
        ]);
    }

    public function update(PartRequest $request, Part $part)
    {
        $part->update($request->validated());

        return redirect()->route('parts.index')
            ->with('success', 'Part updated successfully.');
    }

    public function destroy(Part $part)
    {
        $part->delete();

        return redirect()->route('parts.index')
            ->with('success', 'Part deleted successfully.');
    }

    public function adjust(Request $request, Part $part)
    {
        $request->validate([
            'quantity' => 'required|integer',
            'type' => 'required|in:in,out,adjustment',
            'notes' => 'nullable|string',
        ]);

        $transaction = $part->adjustStock(
            $request->quantity,
            $request->type,
            $request->notes
        );

        return redirect()->back()
            ->with('success', 'Inventory adjusted successfully.');
    }

    public function lowStock()
    {
        $parts = Part::whereRaw('stock_quantity <= min_stock_level')
            ->orderBy('stock_quantity')
            ->paginate(20);

        return Inertia::render('Parts/LowStock', [
            'parts' => $parts,
        ]);
    }

    public function measurements(Part $part)
    {
        return Inertia::render('Parts/Measurements', [
            'part' => $part,
        ]);
    }
}