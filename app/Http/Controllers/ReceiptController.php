<?php

namespace App\Http\Controllers;

use App\Models\Receipt;
use App\Models\ReceiptItem;
use App\Models\ReceiptPayment;
use App\Models\Customer;
use App\Models\Part;
use App\Models\CalibrationJob;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Barryvdh\DomPDF\Facade\Pdf;

class ReceiptController extends Controller
{
    /**
     * Display a listing of receipts.
     */
    public function index(Request $request)
    {
        $query = Receipt::with(['customer', 'job', 'vehicle'])
            ->orderBy('created_at', 'desc');

        // Apply filters
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('receipt_number', 'like', "%{$search}%")
                  ->orWhere('customer_name', 'like', "%{$search}%")
                  ->orWhere('customer_email', 'like', "%{$search}%")
                  ->orWhere('customer_phone', 'like', "%{$search}%");
            });
        }

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('date_from')) {
            $query->whereDate('receipt_date', '>=', $request->date_from);
        }

        if ($request->filled('date_to')) {
            $query->whereDate('receipt_date', '<=', $request->date_to);
        }

        $receipts = $query->paginate(15)
            ->through(function ($receipt) {
                return [
                    'id' => $receipt->id,
                    'receipt_number' => $receipt->receipt_number,
                    'type' => $receipt->type,
                    'status' => $receipt->status,
                    'date' => $receipt->receipt_date,
                    'customer_name' => $receipt->customer_name,
                    'total' => $receipt->total,
                    'items_count' => $receipt->items()->count(),
                ];
            });

        // Get summary statistics
        $summary = [
            'total_receipts' => Receipt::count(),
            'total_sales' => Receipt::where('status', 'paid')->sum('total'),
            'paid_count' => Receipt::where('status', 'paid')->count(),
            'pending_count' => Receipt::whereIn('status', ['pending', 'draft'])->count(),
        ];

        return Inertia::render('Receipts/Index', [
            'receipts' => $receipts,
            'filters' => $request->only(['search', 'type', 'status', 'date_from', 'date_to']),
            'summary' => $summary,
        ]);
    }

    /**
     * Show the form for creating a new receipt.
     */
    public function create()
    {
        $customers = Customer::select('id', 'name', 'email', 'phone', 'company', 'address', 'city', 'state', 'zip')
            ->orderBy('name')
            ->get();

        $parts = Part::select('id', 'name', 'part_number', 'price', 'stock_quantity')
            ->where('stock_quantity', '>', 0)
            ->orderBy('name')
            ->get();

        return Inertia::render('Receipts/Create', [
            'customers' => $customers,
            'parts' => $parts,
        ]);
    }

    /**
     * Store a newly created receipt.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:sale,service,job,estimate',
            'customer_id' => 'required|exists:customers,id',
            'vehicle_id' => 'nullable|exists:vehicles,id',
            'job_id' => 'nullable|exists:calibration_jobs,id',
            'items' => 'required|array|min:1',
            'items.*.type' => 'required|in:part,service,labor,fee',
            'items.*.part_id' => 'nullable|exists:parts,id',
            'items.*.description' => 'required|string',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
            'items.*.discount_percentage' => 'nullable|numeric|min:0|max:100',
            'items.*.tax_rate' => 'nullable|numeric|min:0|max:100',
            'payment_method' => 'nullable|in:cash,credit_card,debit_card,bank_transfer,check,other',
            'payment_reference' => 'nullable|string',
            'notes' => 'nullable|string',
            'terms' => 'nullable|string',
        ]);

        $customer = Customer::find($validated['customer_id']);

        DB::beginTransaction();

        try {
            // Get business settings (you can store these in a settings table)
            $business = [
                'name' => 'AutoTech Solutions',
                'address' => '123 Main Street',
                'city' => 'City',
                'state' => 'ST',
                'zip' => '12345',
                'phone' => '(555) 123-4567',
                'email' => 'info@autotech.com',
                'website' => 'www.autotech.com',
                'tax_id' => '12-3456789',
            ];

            // Create receipt
            $receipt = Receipt::create([
                'type' => $validated['type'],
                'status' => 'draft',
                'customer_id' => $customer->id,
                'customer_name' => $customer->name,
                'customer_email' => $customer->email,
                'customer_phone' => $customer->phone,
                'customer_company' => $customer->company,
                'customer_address' => $customer->address,
                'customer_city' => $customer->city,
                'customer_state' => $customer->state,
                'customer_zip' => $customer->zip,
                'vehicle_id' => $validated['vehicle_id'] ?? null,
                'job_id' => $validated['job_id'] ?? null,
                'user_id' => auth()->id(),
                'receipt_date' => now(),
                'notes' => $validated['notes'] ?? null,
                'terms' => $validated['terms'] ?? null,
                'business_name' => $business['name'],
                'business_address' => $business['address'],
                'business_city' => $business['city'],
                'business_state' => $business['state'],
                'business_zip' => $business['zip'],
                'business_phone' => $business['phone'],
                'business_email' => $business['email'],
                'business_website' => $business['website'],
                'business_tax_id' => $business['tax_id'],
            ]);

            // Create items
            foreach ($validated['items'] as $itemData) {
                $itemData['receipt_id'] = $receipt->id;
                
                // Calculate totals
                $subtotal = $itemData['unit_price'] * $itemData['quantity'];
                $discountAmount = ($itemData['discount_percentage'] ?? 0) > 0 
                    ? $subtotal * ($itemData['discount_percentage'] / 100) 
                    : 0;
                $taxableAmount = $subtotal - $discountAmount;
                $taxAmount = ($itemData['tax_rate'] ?? 0) > 0 
                    ? $taxableAmount * ($itemData['tax_rate'] / 100) 
                    : 0;
                
                ReceiptItem::create([
                    'receipt_id' => $receipt->id,
                    'type' => $itemData['type'],
                    'part_id' => $itemData['part_id'] ?? null,
                    'description' => $itemData['description'],
                    'sku' => $itemData['part_id'] ? Part::find($itemData['part_id'])->part_number : null,
                    'quantity' => $itemData['quantity'],
                    'unit_price' => $itemData['unit_price'],
                    'discount_percentage' => $itemData['discount_percentage'] ?? 0,
                    'tax_rate' => $itemData['tax_rate'] ?? 0,
                ]);

                // Update stock if part was sold
                if ($itemData['type'] === 'part' && isset($itemData['part_id'])) {
                    $part = Part::find($itemData['part_id']);
                    $part->decrement('stock_quantity', $itemData['quantity']);
                }
            }

            // Handle payment if provided
            if ($request->filled('payment_method')) {
                ReceiptPayment::create([
                    'receipt_id' => $receipt->id,
                    'amount' => $receipt->total,
                    'payment_method' => $validated['payment_method'],
                    'payment_reference' => $validated['payment_reference'] ?? null,
                    'payment_date' => now(),
                    'user_id' => auth()->id(),
                ]);
            }

            DB::commit();

            return redirect()->route('receipts.show', $receipt->id)
                ->with('success', 'Receipt created successfully.');

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Failed to create receipt: ' . $e->getMessage());
        }
    }

    /**
     * Display the specified receipt.
     */
    public function show(Receipt $receipt)
    {
        $receipt->load(['items', 'customer', 'vehicle', 'job', 'payments']);

        return Inertia::render('Receipts/Show', [
            'receipt' => [
                'id' => $receipt->id,
                'receipt_number' => $receipt->receipt_number,
                'type' => $receipt->type,
                'status' => $receipt->status,
                'created_at' => $receipt->created_at,
                'updated_at' => $receipt->updated_at,
                'paid_at' => $receipt->paid_at,
                'due_date' => $receipt->due_date,
                
                'customer' => [
                    'id' => $receipt->customer->id,
                    'name' => $receipt->customer_name,
                    'email' => $receipt->customer_email,
                    'phone' => $receipt->customer_phone,
                    'company' => $receipt->customer_company,
                    'address' => $receipt->customer_address,
                    'city' => $receipt->customer_city,
                    'state' => $receipt->customer_state,
                    'zip' => $receipt->customer_zip,
                    'tax_id' => $receipt->customer_tax_id,
                ],
                
                'vehicle' => $receipt->vehicle ? [
                    'id' => $receipt->vehicle->id,
                    'make' => $receipt->vehicle->make,
                    'model' => $receipt->vehicle->model,
                    'year' => $receipt->vehicle->year,
                    'license_plate' => $receipt->vehicle->license_plate,
                    'vin' => $receipt->vehicle->vin,
                ] : null,
                
                'job' => $receipt->job ? [
                    'id' => $receipt->job->id,
                    'job_number' => $receipt->job->job_number,
                    'description' => $receipt->job->description,
                    'technician' => $receipt->job->technician?->name,
                    'completed_at' => $receipt->job->completed_at,
                ] : null,
                
                'items' => $receipt->items->map(fn($item) => [
                    'id' => $item->id,
                    'type' => $item->type,
                    'description' => $item->description,
                    'sku' => $item->sku,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'discount' => $item->discount_percentage,
                    'tax_rate' => $item->tax_rate,
                    'total' => $item->total,
                ]),
                
                'payment_method' => $receipt->payment_method,
                'payment_reference' => $receipt->payment_reference,
                'payment_notes' => $receipt->payment_notes,
                
                'subtotal' => $receipt->subtotal,
                'discount_total' => $receipt->discount_total,
                'tax_total' => $receipt->tax_total,
                'shipping_total' => $receipt->shipping_total,
                'total' => $receipt->total,
                'amount_paid' => $receipt->amount_paid,
                'balance_due' => $receipt->balance_due,
                
                'notes' => $receipt->notes,
                'terms' => $receipt->terms,
                
                'business' => [
                    'name' => $receipt->business_name,
                    'address' => $receipt->business_address,
                    'city' => $receipt->business_city,
                    'state' => $receipt->business_state,
                    'zip' => $receipt->business_zip,
                    'phone' => $receipt->business_phone,
                    'email' => $receipt->business_email,
                    'website' => $receipt->business_website,
                    'tax_id' => $receipt->business_tax_id,
                    'logo' => $receipt->business_logo,
                ],
            ],
        ]);
    }

    /**
     * Show simple receipt for quick sales.
     */
    public function simple(Receipt $receipt)
    {
        return Inertia::render('receipts/simple', [
            'sale' => [
                'id' => $receipt->id,
                'receipt_number' => $receipt->receipt_number,
                'date' => $receipt->receipt_date,
                'customer_name' => $receipt->customer_name,
                'items' => $receipt->items->map(fn($item) => [
                    'name' => $item->description,
                    'quantity' => $item->quantity,
                    'price' => $item->unit_price,
                ]),
                'subtotal' => $receipt->subtotal,
                'tax' => $receipt->tax_total,
                'total' => $receipt->total,
                'payment_method' => $receipt->payment_method ?? 'cash',
                'cashier' => $receipt->user?->name ?? 'System',
            ],
        ]);
    }

    /**
     * Print receipt.
     */
public function print(Receipt $receipt)
{
    $receipt->load(['items', 'customer', 'vehicle', 'job']);
    
    return Inertia::render('receipts/print', [
        'receipt' => [
            'id' => $receipt->id,
            'receipt_number' => $receipt->receipt_number,
            'type' => $receipt->type,
            'status' => $receipt->status,
            'created_at' => $receipt->created_at,
            'paid_at' => $receipt->paid_at,
            'due_date' => $receipt->due_date,
            
            'customer' => [
                'id' => $receipt->customer->id,
                'name' => $receipt->customer_name,
                'email' => $receipt->customer_email,
                'phone' => $receipt->customer_phone,
                'company' => $receipt->customer_company,
                'address' => $receipt->customer_address,
                'city' => $receipt->customer_city,
                'state' => $receipt->customer_state,
                'zip' => $receipt->customer_zip,
                'tax_id' => $receipt->customer_tax_id,
            ],
            
            'vehicle' => $receipt->vehicle ? [
                'id' => $receipt->vehicle->id,
                'make' => $receipt->vehicle->make,
                'model' => $receipt->vehicle->model,
                'year' => $receipt->vehicle->year,
                'license_plate' => $receipt->vehicle->license_plate,
                'vin' => $receipt->vehicle->vin,
            ] : null,
            
            'job' => $receipt->job ? [
                'id' => $receipt->job->id,
                'job_number' => $receipt->job->job_number,
                'description' => $receipt->job->description,
                'technician' => $receipt->job->technician?->name,
                'completed_at' => $receipt->job->completed_at,
            ] : null,
            
            'items' => $receipt->items->map(fn($item) => [
                'id' => $item->id,
                'type' => $item->type,
                'description' => $item->description,
                'sku' => $item->sku,
                'quantity' => $item->quantity,
                'unit_price' => $item->unit_price,
                'discount' => $item->discount_percentage,
                'tax_rate' => $item->tax_rate,
                'total' => $item->total,
            ]),
            
            'payment_method' => $receipt->payment_method,
            'payment_reference' => $receipt->payment_reference,
            'payment_notes' => $receipt->payment_notes,
            
            'subtotal' => $receipt->subtotal,
            'discount_total' => $receipt->discount_total,
            'tax_total' => $receipt->tax_total,
            'shipping_total' => $receipt->shipping_total,
            'total' => $receipt->total,
            'amount_paid' => $receipt->amount_paid,
            'balance_due' => $receipt->balance_due,
            
            'notes' => $receipt->notes,
            'terms' => $receipt->terms,
            
            'business' => [
                'name' => $receipt->business_name,
                'address' => $receipt->business_address,
                'city' => $receipt->business_city,
                'state' => $receipt->business_state,
                'zip' => $receipt->business_zip,
                'phone' => $receipt->business_phone,
                'email' => $receipt->business_email,
                'website' => $receipt->business_website,
                'tax_id' => $receipt->business_tax_id,
                'logo' => $receipt->business_logo,
            ],
        ],
    ]);
}

    /**
     * Download receipt as PDF.
     */
    public function downloadPdf(Receipt $receipt)
    {
        $receipt->load(['items', 'customer', 'vehicle', 'job']);
        
        $pdf = Pdf::loadView('pdfs.receipt', [
            'receipt' => $receipt,
            'business' => [
                'name' => $receipt->business_name,
                'address' => $receipt->business_address,
                'city' => $receipt->business_city,
                'state' => $receipt->business_state,
                'zip' => $receipt->business_zip,
                'phone' => $receipt->business_phone,
                'email' => $receipt->business_email,
            ]
        ]);

        return $pdf->download("receipt-{$receipt->receipt_number}.pdf");
    }

    /**
     * Duplicate a receipt.
     */
    public function duplicate(Receipt $receipt)
    {
        $newReceipt = $receipt->replicate();
        $newReceipt->receipt_number = Receipt::generateReceiptNumber($receipt->type);
        $newReceipt->status = 'draft';
        $newReceipt->created_at = now();
        $newReceipt->updated_at = now();
        $newReceipt->save();

        // Duplicate items
        foreach ($receipt->items as $item) {
            $newItem = $item->replicate();
            $newItem->receipt_id = $newReceipt->id;
            $newItem->save();
        }

        return redirect()->route('receipts.show', $newReceipt->id)
            ->with('success', 'Receipt duplicated successfully.');
    }

    /**
     * Email receipt.
     */
    public function email(Receipt $receipt)
    {
        // Send email logic here
        // You can use Laravel mail
        
        return back()->with('success', 'Receipt sent successfully.');
    }

    /**
     * Add payment to receipt.
     */
    public function addPayment(Request $request, Receipt $receipt)
    {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:0.01|max:' . $receipt->balance_due,
            'payment_method' => 'required|in:cash,credit_card,debit_card,bank_transfer,check,other',
            'payment_reference' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        ReceiptPayment::create([
            'receipt_id' => $receipt->id,
            'amount' => $validated['amount'],
            'payment_method' => $validated['payment_method'],
            'payment_reference' => $validated['payment_reference'] ?? null,
            'payment_date' => now(),
            'notes' => $validated['notes'] ?? null,
            'user_id' => auth()->id(),
        ]);

        return back()->with('success', 'Payment added successfully.');
    }

    /**
     * Cancel receipt.
     */
    public function cancel(Receipt $receipt)
    {
        if ($receipt->status === 'paid') {
            return back()->with('error', 'Cannot cancel a paid receipt.');
        }

        $receipt->update(['status' => 'cancelled']);

        // Restore stock if needed
        if ($receipt->type === 'sale') {
            foreach ($receipt->items as $item) {
                if ($item->type === 'part' && $item->part_id) {
                    $part = Part::find($item->part_id);
                    if ($part) {
                        $part->increment('stock_quantity', $item->quantity);
                    }
                }
            }
        }

        return back()->with('success', 'Receipt cancelled successfully.');
    }
}