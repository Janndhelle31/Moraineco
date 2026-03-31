<?php

namespace App\Http\Controllers;

use App\Models\CalibrationJob;
use App\Models\Tool;
use App\Models\User;
use App\Models\Receipt;
use App\Models\ReceiptItem;
use App\Models\ReceiptPayment;
use App\Services\CalibrationService;
use App\Http\Requests\CalibrationJobRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CalibrationJobController extends Controller
{
    public function index(Request $request)
    {
        $query = CalibrationJob::with(['tool', 'customer', 'technician']);

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('job_number', 'like', "%{$search}%")
                  ->orWhereHas('tool', function ($toolQuery) use ($search) {
                      $toolQuery->where('name', 'like', "%{$search}%");
                  })
                  ->orWhereHas('customer', function ($customerQuery) use ($search) {
                      $customerQuery->where('name', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $jobs = $query->orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render('CalibrationJobs/Index', [
            'jobs' => $jobs,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create()
    {
        $tools = Tool::where('status', 'active')->get();
        $technicians = User::all();

        return Inertia::render('CalibrationJobs/Create', [
            'tools' => $tools,
            'technicians' => $technicians,
        ]);
    }

    public function store(CalibrationJobRequest $request)
    {
        DB::transaction(function () use ($request) {
            $job = CalibrationJob::create($request->validated());

            // Update tool status if needed
            $job->tool->update(['status' => 'under_maintenance']);
        });

        return redirect()->route('calibration.jobs.index')
            ->with('success', 'Calibration job created successfully.');
    }

    public function show(CalibrationJob $calibrationJob)
    {
        $calibrationJob->load(['tool', 'customer', 'vehicle', 'technician']);

        return Inertia::render('CalibrationJobs/Show', [
            'job' => $calibrationJob,
        ]);
    }

    public function edit(CalibrationJob $calibrationJob)
    {
        $tools = Tool::all();
        $technicians = User::all();

        return Inertia::render('CalibrationJobs/Edit', [
            'job' => $calibrationJob,
            'tools' => $tools,
            'technicians' => $technicians,
        ]);
    }

    public function update(Request $request, CalibrationJob $calibrationJob)
    {
        $request->validate([
            'status' => 'required|in:pending,in_progress,completed,cancelled,failed',
            'as_found_readings' => 'nullable|array',
            'as_left_readings' => 'nullable|array',
            'is_within_tolerance' => 'nullable|boolean',
            'notes' => 'nullable|string',
        ]);

        DB::transaction(function () use ($request, $calibrationJob) {
            if ($request->status === 'completed') {
                $calibrationJob->complete(
                    [
                        'as_found' => $request->as_found_readings,
                        'as_left' => $request->as_left_readings,
                    ],
                    $request->is_within_tolerance ?? true
                );
            } else {
                $calibrationJob->update($request->only(['status', 'notes']));
            }
        });

        return redirect()->route('calibration.jobs.show', $calibrationJob)
            ->with('success', 'Calibration job updated successfully.');
    }

    public function destroy(CalibrationJob $calibrationJob)
    {
        $calibrationJob->delete();

        return redirect()->route('calibration.jobs.index')
            ->with('success', 'Calibration job deleted successfully.');
    }

    public function complete(Request $request, CalibrationJob $calibrationJob)
{
    $request->validate([
        'as_found_readings' => 'required|array',
        'as_left_readings' => 'required|array',
        'is_within_tolerance' => 'required|boolean',
        'notes' => 'nullable|string',
    ]);

    DB::transaction(function () use ($request, $calibrationJob) {
        $calibrationJob->complete(
            [
                'as_found' => $request->as_found_readings,
                'as_left' => $request->as_left_readings,
            ],
            $request->is_within_tolerance
        );

        if ($request->has('notes')) {
            $calibrationJob->update(['notes' => $request->notes]);
        }
    });

    return redirect()->route('calibration.jobs.show', $calibrationJob)
        ->with('success', 'Calibration job completed successfully.');
}

public function processPayment(Request $request, CalibrationJob $job)
{
    $validated = $request->validate([
        'amount' => 'required|numeric|min:0',
        'payment_method' => 'required|in:cash,credit_card,debit_card,bank_transfer,check',
        'payment_reference' => 'nullable|string',
        'notes' => 'nullable|string',
    ]);

    DB::beginTransaction();
    
    try {
        // Create receipt
        $receipt = Receipt::create([
            'type' => 'job',
            'status' => 'paid', // Will be updated by payment model
            'customer_id' => $job->customer_id,
            'customer_name' => $job->customer->name,
            'customer_email' => $job->customer->email,
            'customer_phone' => $job->customer->phone,
            'job_id' => $job->id,
            'vehicle_id' => $job->vehicle_id,
            'user_id' => auth()->id(),
            'receipt_date' => now(),
            'subtotal' => $validated['amount'],
            'tax_total' => 0,
            'total' => $validated['amount'],
            'amount_paid' => 0, // Will be updated by payment model
            'balance_due' => $validated['amount'], // Will be updated by payment model
            'business_name' => 'AutoTech Solutions',
            'business_address' => '123 Main Street',
            'business_city' => 'City',
            'business_state' => 'ST',
            'business_zip' => '12345',
            'business_phone' => '(555) 123-4567',
            'business_email' => 'info@autotech.com',
        ]);

        // Add job as receipt item
        ReceiptItem::create([
            'receipt_id' => $receipt->id,
            'type' => 'service',
            'description' => "Calibration Job #{$job->job_number} - {$job->tool->name}",
            'quantity' => 1,
            'unit_price' => $validated['amount'],
            'total' => $validated['amount'],
        ]);

        // Add payment record - this will trigger the boot method to update receipt
        ReceiptPayment::create([
            'receipt_id' => $receipt->id,
            'amount' => $validated['amount'],
            'payment_method' => $validated['payment_method'],
            'payment_reference' => $validated['payment_reference'],
            'payment_date' => now(),
            'notes' => $validated['notes'] ?? null,
            'user_id' => auth()->id(),
        ]);

        DB::commit();

        // Refresh receipt to get updated values
        $receipt->refresh();

        return response()->json([
            'success' => true,
            'receipt' => [
                'id' => $receipt->id,
                'receipt_number' => $receipt->receipt_number,
                'total' => $receipt->total,
                'amount_paid' => $receipt->amount_paid,
                'balance_due' => $receipt->balance_due,
            ]
        ]);

    } catch (\Exception $e) {
        DB::rollBack();
        return response()->json([
            'success' => false,
            'error' => 'Payment processing failed: ' . $e->getMessage()
        ], 500);
    }
}

public function certificate(CalibrationJob $calibrationJob)
{
    if (!$calibrationJob->certificate_number) {
        return redirect()->back()->with('error', 'No certificate available for this job.');
    }

    $certificate = app(CalibrationService::class)->generateCertificate($calibrationJob);

    return Inertia::render('CalibrationJobs/Certificate', [
        'job' => $calibrationJob->load(['tool', 'technician', 'customer']),
        'certificate' => $certificate,
    ]);
}
}