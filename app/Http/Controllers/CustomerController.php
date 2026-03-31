<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Vehicle;
use App\Models\CalibrationJob;
use App\Http\Requests\CustomerRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $query = Customer::query()->withCount('vehicles');

        // Apply filters
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%")
                  ->orWhere('company', 'like', "%{$search}%");
            });
        }

        if ($request->has('type') && $request->type) {
            $query->where('type', $request->type);
        }

        if ($request->has('city') && $request->city) {
            $query->where('city', $request->city);
        }

        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        $customers = $query->orderBy('name')->paginate(10);

        // Calculate summary data
        $summary = $this->getSummaryData();

        // Calculate type counts for StatusGrid
        $typeCounts = [
            'individual' => Customer::where('type', 'individual')->count(),
            'business' => Customer::where('type', 'business')->count(),
            'vip' => Customer::where('type', 'vip')->count(),
        ];

        // Get distinct cities for filter dropdown
        $cities = Customer::whereNotNull('city')
            ->distinct()
            ->pluck('city')
            ->map(fn($city) => ['value' => $city, 'label' => $city])
            ->values();

        return Inertia::render('Customers/Index', [
            'customers' => $customers,
            'summary' => $summary,
            'filters' => $request->only(['search', 'type', 'city', 'status']),
            'typeCounts' => $typeCounts,
            'cities' => $cities,
        ]);
    }

    public function create()
    {
        return Inertia::render('Customers/Create');
    }

    public function store(CustomerRequest $request)
    {
        Customer::create($request->validated());

        return redirect()->route('customers.index')
            ->with('success', 'Customer created successfully.');
    }

    public function show(Customer $customer)
    {
        $customer->load(['vehicles' => function ($query) {
            $query->latest();
        }]);

        // Load jobs count and total spent
        $customer->loadCount('jobs');
        $customer->total_spent = CalibrationJob::where('customer_id', $customer->id)
            ->where('status', 'completed')
            ->sum('total_amount') ?? 0;

        return Inertia::render('Customers/Show', [
            'customer' => $customer,
        ]);
    }

    public function edit(Customer $customer)
    {
        return Inertia::render('Customers/Edit', [
            'customer' => $customer,
        ]);
    }

    public function update(CustomerRequest $request, Customer $customer)
    {
        $customer->update($request->validated());

        return redirect()->route('customers.index')
            ->with('success', 'Customer updated successfully.');
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();

        return redirect()->route('customers.index')
            ->with('success', 'Customer deleted successfully.');
    }

    public function vehicles(Customer $customer)
    {
        return Inertia::render('Customers/Vehicles', [
            'customer' => $customer,
            'vehicles' => $customer->vehicles()->latest()->paginate(10),
        ]);
    }

    public function jobs(Customer $customer)
    {
        $jobs = $customer->jobs()->with('tool')->latest()->paginate(10);

        return Inertia::render('Customers/Jobs', [
            'customer' => $customer,
            'jobs' => $jobs,
        ]);
    }

    public function sendEmail(Customer $customer)
    {
        // Implement email sending logic
        return redirect()->back()->with('info', 'Email feature coming soon.');
    }

    public function export(Customer $customer)
    {
        // Implement export logic
        return redirect()->back()->with('info', 'Export feature coming soon.');
    }

    public function print(Customer $customer)
    {
        // Implement print logic
        return Inertia::render('Customers/Print', [
            'customer' => $customer,
        ]);
    }

    public function duplicate(Customer $customer)
    {
        $newCustomer = $customer->replicate();
        $newCustomer->name = $customer->name . ' (Copy)';
        $newCustomer->email = null; // Clear email to avoid duplication
        $newCustomer->save();

        return redirect()->route('customers.index')
            ->with('success', 'Customer duplicated successfully.');
    }

    /**
     * Get summary data for the dashboard
     */
    private function getSummaryData(): array
    {
        // Get total customers count
        $totalCustomers = Customer::count();
        
        // Get counts by type
        $individualCount = Customer::where('type', 'individual')->count();
        $businessCount = Customer::where('type', 'business')->count();
        $vipCount = Customer::where('type', 'vip')->count();
        
        // Get total vehicles count
        $totalVehicles = Vehicle::count();
        
        // Get customers with vehicles
        $customersWithVehicles = Customer::has('vehicles')->count();
        
        // Get total revenue from completed calibration jobs
        $totalSpent = CalibrationJob::where('status', 'completed')
            ->sum('total_amount') ?? 0;
        
        // Get active customers (customers with at least one job in the last 6 months)
        $sixMonthsAgo = now()->subMonths(6);
        $activeCustomers = Customer::whereHas('jobs', function ($query) use ($sixMonthsAgo) {
            $query->where('created_at', '>=', $sixMonthsAgo);
        })->count();
        
        // Get new customers this month
        $newCustomersThisMonth = Customer::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();
        
        // Calculate average spent per customer
        $customersWithSpent = Customer::has('jobs')->count();
        $avgSpentPerCustomer = $customersWithSpent > 0 
            ? $totalSpent / $customersWithSpent 
            : 0;

        return [
            'total_customers' => $totalCustomers,
            'individual_count' => $individualCount,
            'business_count' => $businessCount,
            'vip_count' => $vipCount,
            'total_vehicles' => $totalVehicles,
            'total_spent' => $totalSpent,
            'active_customers' => $activeCustomers,
            'avg_spent_per_customer' => round($avgSpentPerCustomer, 2),
            'new_customers_this_month' => $newCustomersThisMonth,
            'customers_with_vehicles' => $customersWithVehicles,
        ];
    }
}