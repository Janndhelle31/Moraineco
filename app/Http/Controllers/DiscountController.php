<?php

namespace App\Http\Controllers;

use App\Models\Discount;
use App\Http\Requests\DiscountRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DiscountController extends Controller
{
    public function index(Request $request)
    {
        $query = Discount::query();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%");
            });
        }

        if ($request->has('is_active')) {
            $query->where('is_active', $request->is_active);
        }

        $discounts = $query->orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render('Discounts/Index', [
            'discounts' => $discounts,
            'filters' => $request->only(['search', 'is_active']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Discounts/Create');
    }

    public function store(DiscountRequest $request)
    {
        Discount::create($request->validated());

        return redirect()->route('discounts.index')
            ->with('success', 'Discount created successfully.');
    }

    public function show(Discount $discount)
    {
        return Inertia::render('Discounts/Show', [
            'discount' => $discount,
        ]);
    }

    public function edit(Discount $discount)
    {
        return Inertia::render('Discounts/Edit', [
            'discount' => $discount,
        ]);
    }

    public function update(DiscountRequest $request, Discount $discount)
    {
        $discount->update($request->validated());

        return redirect()->route('discounts.index')
            ->with('success', 'Discount updated successfully.');
    }

    public function destroy(Discount $discount)
    {
        $discount->delete();

        return redirect()->route('discounts.index')
            ->with('success', 'Discount deleted successfully.');
    }

    public function toggleStatus(Discount $discount)
    {
        $discount->update(['is_active' => !$discount->is_active]);

        return redirect()->back()->with('success', 
            $discount->is_active ? 'Discount activated successfully.' : 'Discount deactivated successfully.'
        );
    }

    public function apply(Request $request, Discount $discount)
    {
        $request->validate([
            'subtotal' => 'required|numeric|min:0',
        ]);

        $discountAmount = $discount->calculateDiscount($request->subtotal);

        if ($discountAmount > 0) {
            $discount->apply();
        }

        return response()->json([
            'discount_amount' => $discountAmount,
            'total' => $request->subtotal - $discountAmount,
        ]);
    }
}