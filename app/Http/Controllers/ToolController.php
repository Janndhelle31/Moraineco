<?php

namespace App\Http\Controllers;

use App\Models\Tool;
use App\Http\Requests\ToolRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Carbon\Carbon;

class ToolController extends Controller
{
    public function index(Request $request)
    {
        $query = Tool::query();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('manufacturer', 'like', "%{$search}%")
                  ->orWhere('model', 'like', "%{$search}%")
                  ->orWhere('serial_number', 'like', "%{$search}%");
            });
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $tools = $query->orderBy('name')->paginate(10);

        return Inertia::render('Tools/Index', [
            'tools' => $tools,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Tools/Create');
    }

    public function store(ToolRequest $request)
    {
        $data = $request->validated();
        
        // Calculate next calibration date
        if (isset($data['last_calibration_date'])) {
            $lastDate = Carbon::parse($data['last_calibration_date']);
            $data['next_calibration_date'] = $lastDate->copy()->addDays($data['calibration_frequency_days']);
        }

        Tool::create($data);

        return redirect()->route('tools.index')
            ->with('success', 'Tool created successfully.');
    }

    public function show(Tool $tool)
    {
        $tool->load(['calibrationJobs' => function ($query) {
            $query->latest()->limit(10);
        }]);

        return Inertia::render('Tools/Show', [
            'tool' => $tool,
        ]);
    }

    public function edit(Tool $tool)
    {
        return Inertia::render('Tools/Edit', [
            'tool' => $tool,
        ]);
    }

    public function update(ToolRequest $request, Tool $tool)
    {
        $data = $request->validated();

        // Recalculate next calibration date if last calibration date changed
        if (isset($data['last_calibration_date']) && 
            $data['last_calibration_date'] != $tool->last_calibration_date?->format('Y-m-d')) {
            $lastDate = Carbon::parse($data['last_calibration_date']);
            $data['next_calibration_date'] = $lastDate->copy()->addDays($data['calibration_frequency_days']);
        }

        $tool->update($data);

        return redirect()->route('tools.index')
            ->with('success', 'Tool updated successfully.');
    }

    public function destroy(Tool $tool)
    {
        $tool->delete();

        return redirect()->route('tools.index')
            ->with('success', 'Tool deleted successfully.');
    }

    public function calibrate(Request $request, Tool $tool)
    {
        $request->validate([
            'calibration_date' => 'required|date',
            'readings' => 'required|array',
        ]);

        $tool->updateCalibrationDates(Carbon::parse($request->calibration_date));

        return redirect()->back()
            ->with('success', 'Tool calibration recorded successfully.');
    }

    public function history(Tool $tool)
    {
        return Inertia::render('Tools/History', [
            'tool' => $tool,
            'history' => $tool->calibrationJobs()
                ->with('technician')
                ->latest()
                ->paginate(20),
        ]);
    }
}