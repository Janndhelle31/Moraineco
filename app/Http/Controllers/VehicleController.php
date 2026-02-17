<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use App\Models\Customer;
use App\Http\Requests\VehicleRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class VehicleController extends Controller
{
    /**
     * Display a listing of vehicles.
     */
    public function index(Request $request)
    {
        $query = Vehicle::with('customer');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('license_plate', 'like', "%{$search}%")
                  ->orWhere('vin', 'like', "%{$search}%")
                  ->orWhere('make', 'like', "%{$search}%")
                  ->orWhere('model', 'like', "%{$search}%")
                  ->orWhereHas('customer', function ($customerQuery) use ($search) {
                      $customerQuery->where('name', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->has('customer_id')) {
            $query->where('customer_id', $request->customer_id);
        }

        $vehicles = $query->orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render('Vehicles/Index', [
            'vehicles' => $vehicles,
            'filters' => $request->only(['search', 'customer_id']),
        ]);
    }

    /**
     * Show form for creating a new vehicle.
     */
    public function create(Request $request)
    {
        $customers = Customer::orderBy('name')->get();
        
        return Inertia::render('Vehicles/Create', [
            'customers' => $customers,
            'selectedCustomerId' => $request->customer_id,
        ]);
    }

    /**
     * Store a newly created vehicle.
     */
    public function store(VehicleRequest $request)
    {
        Vehicle::create($request->validated());

        return redirect()->route('vehicles.index')
            ->with('success', 'Vehicle created successfully.');
    }

    /**
     * Display the specified vehicle.
     */
    public function show(Vehicle $vehicle)
    {
        $vehicle->load(['customer', 'calibrationJobs' => function ($query) {
            $query->with('tool')->latest()->limit(10);
        }]);

        return Inertia::render('Vehicles/Show', [
            'vehicle' => $vehicle,
        ]);
    }

    /**
     * Show form for editing vehicle.
     */
    public function edit(Vehicle $vehicle)
    {
        $customers = Customer::orderBy('name')->get();

        return Inertia::render('Vehicles/Edit', [
            'vehicle' => $vehicle,
            'customers' => $customers,
        ]);
    }

    /**
     * Update the specified vehicle.
     */
    public function update(VehicleRequest $request, Vehicle $vehicle)
    {
        $vehicle->update($request->validated());

        return redirect()->route('vehicles.index')
            ->with('success', 'Vehicle updated successfully.');
    }

    /**
     * Remove the specified vehicle.
     */
    public function destroy(Vehicle $vehicle)
    {
        $vehicle->delete();

        return redirect()->route('vehicles.index')
            ->with('success', 'Vehicle deleted successfully.');
    }

    /**
     * Display vehicle calibration history.
     */
    public function history(Vehicle $vehicle)
    {
        $vehicle->load(['customer', 'calibrationJobs' => function ($query) {
            $query->with(['tool', 'technician'])
                  ->latest()
                  ->paginate(20);
        }]);

        return Inertia::render('Vehicles/History', [
            'vehicle' => $vehicle,
        ]);
    }
}