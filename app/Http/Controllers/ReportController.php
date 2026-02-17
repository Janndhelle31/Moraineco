<?php

namespace App\Http\Controllers;

use App\Models\CalibrationJob;
use App\Models\Tool;
use App\Models\Part;
use App\Models\Customer;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Carbon\Carbon;

class ReportController extends Controller
{
    public function index()
    {
        $summary = [
            'totalCalibrations' => CalibrationJob::count(),
            'completedThisMonth' => CalibrationJob::whereMonth('completed_date', Carbon::now()->month)
                ->whereYear('completed_date', Carbon::now()->year)
                ->count(),
            'overdueCount' => Tool::where('next_calibration_date', '<', Carbon::now())
                ->where('status', 'active')
                ->count(),
            'toolsCount' => Tool::where('status', 'active')->count(),
            'partsCount' => Part::count(),
            'customersCount' => Customer::count(),
            'inventoryValue' => Part::sum(\DB::raw('stock_quantity * cost')),
        ];

        return Inertia::render('Reports/Index', [
            'summary' => $summary,
        ]);
    }

    public function calibrationSummary(Request $request)
    {
        $request->validate([
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $startDate = $request->start_date ? Carbon::parse($request->start_date) : Carbon::now()->startOfMonth();
        $endDate = $request->end_date ? Carbon::parse($request->end_date) : Carbon::now()->endOfMonth();

        $jobs = CalibrationJob::with(['tool', 'technician'])
            ->whereBetween('calibration_date', [$startDate, $endDate])
            ->get();

        $summary = [
            'total_jobs' => $jobs->count(),
            'completed' => $jobs->where('status', 'completed')->count(),
            'failed' => $jobs->where('status', 'failed')->count(),
            'in_progress' => $jobs->where('status', 'in_progress')->count(),
            'within_tolerance' => $jobs->where('is_within_tolerance', true)->count(),
            'out_of_tolerance' => $jobs->where('is_within_tolerance', false)->count(),
            'by_tool_type' => $jobs->groupBy('tool.type')->map->count(),
            'daily' => $jobs->groupBy(function ($job) {
                return $job->calibration_date->format('Y-m-d');
            })->map->count(),
        ];

        return Inertia::render('Reports/CalibrationSummary', [
            'summary' => $summary,
            'date_range' => [
                'start' => $startDate->format('Y-m-d'),
                'end' => $endDate->format('Y-m-d'),
            ],
        ]);
    }

    public function inventoryValue()
    {
        $parts = Part::all();
        
        $summary = [
            'total_value' => $parts->sum(function ($part) {
                return $part->stock_quantity * $part->cost;
            }),
            'total_retail' => $parts->sum(function ($part) {
                return $part->stock_quantity * $part->price;
            }),
            'total_parts' => $parts->count(),
            'total_quantity' => $parts->sum('stock_quantity'),
            'low_stock_count' => $parts->filter->isLowStock()->count(),
            'out_of_stock_count' => $parts->filter->isOutOfStock()->count(),
            'by_category' => $parts->groupBy('category')->map(function ($categoryParts) {
                return [
                    'count' => $categoryParts->count(),
                    'value' => $categoryParts->sum(function ($part) {
                        return $part->stock_quantity * $part->cost;
                    }),
                ];
            }),
        ];

        return Inertia::render('Reports/InventoryValue', [
            'summary' => $summary,
            'parts' => $parts->map(function ($part) {
                return [
                    'name' => $part->name,
                    'part_number' => $part->part_number,
                    'stock' => $part->stock_quantity,
                    'cost' => $part->cost,
                    'value' => $part->stock_quantity * $part->cost,
                    'status' => $part->isLowStock() ? 'Low Stock' : 'Normal',
                ];
            })->sortByDesc('value')->values(),
        ]);
    }

    public function customerHistory(Request $request)
    {
        $customers = Customer::withCount('calibrationJobs')
            ->with(['calibrationJobs' => function ($query) {
                $query->latest()->limit(5);
            }])
            ->get()
            ->map(function ($customer) {
                return [
                    'id' => $customer->id,
                    'name' => $customer->name,
                    'company' => $customer->company,
                    'total_jobs' => $customer->calibration_jobs_count,
                    'total_spent' => $customer->calibrationJobs->sum(function ($job) {
                        // You would calculate actual cost here
                        return 0;
                    }),
                    'last_job' => $customer->calibrationJobs->first()?->calibration_date,
                    'recent_jobs' => $customer->calibrationJobs,
                ];
            });

        return Inertia::render('Reports/CustomerHistory', [
            'customers' => $customers,
        ]);
    }

    public function toolUtilization(Request $request)
{
    $tools = Tool::withCount('calibrationJobs')
        ->with(['calibrationJobs' => function ($query) {
            $query->latest()->limit(1);
        }])
        ->get()
        ->map(function ($tool) {
            return [
                'id' => $tool->id,
                'name' => $tool->name,
                'type' => $tool->type,
                'total_calibrations' => $tool->calibration_jobs_count,
                'last_calibration' => $tool->calibrationJobs->first()?->calibration_date,
                'status' => $tool->status,
                'days_until_due' => $tool->daysUntilDue(),
            ];
        });

    return Inertia::render('Reports/ToolUtilization', [
        'tools' => $tools,
    ]);
}

public function trends(Request $request)
{
    $months = collect(range(5, 0))->map(function ($i) {
        $date = Carbon::now()->subMonths($i);
        return [
            'month' => $date->format('M Y'),
            'calibrations' => CalibrationJob::whereMonth('calibration_date', $date->month)
                ->whereYear('calibration_date', $date->year)
                ->count(),
            'completed' => CalibrationJob::whereMonth('completed_date', $date->month)
                ->whereYear('completed_date', $date->year)
                ->count(),
        ];
    });

    return Inertia::render('Reports/Trends', [
        'trends' => $months,
    ]);
}

public function certificates(Request $request)
{
    $certificates = CalibrationJob::whereNotNull('certificate_number')
        ->with(['tool', 'technician'])
        ->latest()
        ->paginate(20);

    return Inertia::render('Reports/Certificates', [
        'certificates' => $certificates,
    ]);
}
}