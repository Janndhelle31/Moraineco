<?php

namespace App\Http\Controllers;

use App\Models\CalibrationJob;
use App\Models\Tool;
use App\Models\Part;
use App\Models\Report;
use App\Models\Customer;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function index()
    {
        // Get reports from database - only active ones, ordered by sort_order
        $reports = Report::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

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
            'inventoryValue' => Part::sum(DB::raw('stock_quantity * cost')),
        ];

        // Get recent reports 
        $recentReports = Report::where('is_active', true)
            ->inRandomOrder()
            ->limit(5)
            ->get()
            ->map(function ($report) {
                return [
                    'id' => $report->id,
                    'name' => $report->title . ' - ' . Carbon::now()->format('F Y'),
                    'generated_at' => Carbon::now()->subDays(rand(1, 12))->toDateTimeString(),
                    'type' => $report->type,
                ];
            });

        return Inertia::render('Reports/Index', [
            'reports' => $reports,
            'summary' => $summary,
            'recentReports' => $recentReports,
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
                    'price' => $part->price,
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

    public function download(Request $request, $type)
    {
        $validated = $request->validate([
            'format' => 'required|in:pdf,excel,csv',
        ]);

        $format = $validated['format'];
        
        switch ($type) {
            case 'inventory-value':
                return $this->downloadInventoryValue($format);
            case 'calibration-summary':
                return $this->downloadCalibrationSummary($format);
            case 'customer-history':
                return $this->downloadCustomerHistory($format);
            case 'tool-utilization':
                return $this->downloadToolUtilization($format);
            case 'trends':
                return $this->downloadTrends($format);
            case 'certificates':
                return $this->downloadCertificates($format);
            default:
                abort(404, 'Report type not found');
        }
    }

    private function downloadInventoryValue($format)
    {
        $parts = Part::all();
        
        $summary = [
            'total_value' => $parts->sum(function ($part) {
                return $part->stock_quantity * $part->cost;
            }),
            'total_parts' => $parts->count(),
            'low_stock_count' => $parts->filter->isLowStock()->count(),
            'out_of_stock_count' => $parts->filter->isOutOfStock()->count(),
        ];

        $data = [
            'title' => 'Inventory Value Report',
            'date' => Carbon::now()->format('Y-m-d'),
            'summary' => $summary,
            'parts' => $parts,
        ];

        if ($format === 'csv') {
            return $this->generateCsv($data);
        }
        
        // Default text format
        $content = "INVENTORY VALUE REPORT\n";
        $content .= "Generated: " . Carbon::now()->format('Y-m-d H:i:s') . "\n";
        $content .= str_repeat("=", 50) . "\n\n";
        $content .= "SUMMARY\n";
        $content .= str_repeat("-", 30) . "\n";
        $content .= "Total Value: $" . number_format($summary['total_value'], 2) . "\n";
        $content .= "Total Parts: " . $summary['total_parts'] . "\n";
        $content .= "Low Stock Items: " . $summary['low_stock_count'] . "\n";
        $content .= "Out of Stock: " . $summary['out_of_stock_count'] . "\n\n";
        $content .= "DETAILS\n";
        $content .= str_repeat("-", 30) . "\n";
        $content .= str_pad("Part Number", 20) . str_pad("Name", 30) . str_pad("Stock", 10) . str_pad("Cost", 15) . "Value\n";
        $content .= str_repeat("-", 80) . "\n";
        
        foreach ($parts as $part) {
            $value = $part->stock_quantity * $part->cost;
            $content .= str_pad(substr($part->part_number, 0, 18), 20) . 
                       str_pad(substr($part->name, 0, 28), 30) . 
                       str_pad($part->stock_quantity, 10) . 
                       str_pad("$" . number_format($part->cost, 2), 15) . 
                       "$" . number_format($value, 2) . "\n";
        }
        
        return response($content)
            ->header('Content-Type', 'text/plain')
            ->header('Content-Disposition', 'attachment; filename="inventory-value-report.txt"');
    }

    private function downloadCalibrationSummary($format)
    {
        $jobs = CalibrationJob::with(['tool', 'technician'])
            ->whereMonth('calibration_date', Carbon::now()->month)
            ->get();

        $summary = [
            'total' => $jobs->count(),
            'completed' => $jobs->where('status', 'completed')->count(),
            'in_progress' => $jobs->where('status', 'in_progress')->count(),
            'pending' => $jobs->where('status', 'pending')->count(),
        ];

        $content = "CALIBRATION SUMMARY REPORT\n";
        $content .= "Generated: " . Carbon::now()->format('Y-m-d H:i:s') . "\n";
        $content .= "Month: " . Carbon::now()->format('F Y') . "\n\n";
        $content .= "SUMMARY\n";
        $content .= str_repeat("-", 30) . "\n";
        $content .= "Total Jobs: " . $summary['total'] . "\n";
        $content .= "Completed: " . $summary['completed'] . "\n";
        $content .= "In Progress: " . $summary['in_progress'] . "\n";
        $content .= "Pending: " . $summary['pending'] . "\n";

        return response($content)
            ->header('Content-Type', 'text/plain')
            ->header('Content-Disposition', 'attachment; filename="calibration-summary-report.txt"');
    }

    private function downloadCustomerHistory($format)
    {
        $customers = Customer::withCount('calibrationJobs')->get();

        $content = "CUSTOMER HISTORY REPORT\n";
        $content .= "Generated: " . Carbon::now()->format('Y-m-d H:i:s') . "\n\n";
        $content .= str_pad("Customer", 30) . str_pad("Company", 30) . "Total Jobs\n";
        $content .= str_repeat("-", 70) . "\n";

        foreach ($customers as $customer) {
            $content .= str_pad(substr($customer->name, 0, 28), 30) . 
                       str_pad(substr($customer->company ?? 'N/A', 0, 28), 30) . 
                       $customer->calibration_jobs_count . "\n";
        }

        return response($content)
            ->header('Content-Type', 'text/plain')
            ->header('Content-Disposition', 'attachment; filename="customer-history-report.txt"');
    }

    private function downloadToolUtilization($format)
    {
        $tools = Tool::withCount('calibrationJobs')->get();

        $content = "TOOL UTILIZATION REPORT\n";
        $content .= "Generated: " . Carbon::now()->format('Y-m-d H:i:s') . "\n\n";
        $content .= str_pad("Tool Name", 30) . str_pad("Type", 20) . str_pad("Status", 15) . "Calibrations\n";
        $content .= str_repeat("-", 70) . "\n";

        foreach ($tools as $tool) {
            $content .= str_pad(substr($tool->name, 0, 28), 30) . 
                       str_pad($tool->type, 20) . 
                       str_pad($tool->status, 15) . 
                       $tool->calibration_jobs_count . "\n";
        }

        return response($content)
            ->header('Content-Type', 'text/plain')
            ->header('Content-Disposition', 'attachment; filename="tool-utilization-report.txt"');
    }

    private function downloadTrends($format)
    {
        $months = collect(range(5, 0))->map(function ($i) {
            $date = Carbon::now()->subMonths($i);
            return [
                'month' => $date->format('M Y'),
                'count' => CalibrationJob::whereMonth('calibration_date', $date->month)
                    ->whereYear('calibration_date', $date->year)
                    ->count(),
            ];
        });

        $content = "MONTHLY TRENDS REPORT\n";
        $content .= "Generated: " . Carbon::now()->format('Y-m-d H:i:s') . "\n\n";
        $content .= str_pad("Month", 15) . "Calibrations\n";
        $content .= str_repeat("-", 25) . "\n";

        foreach ($months as $month) {
            $content .= str_pad($month['month'], 15) . $month['count'] . "\n";
        }

        return response($content)
            ->header('Content-Type', 'text/plain')
            ->header('Content-Disposition', 'attachment; filename="trends-report.txt"');
    }

    private function downloadCertificates($format)
    {
        $certificates = CalibrationJob::whereNotNull('certificate_number')
            ->with(['tool', 'technician'])
            ->latest()
            ->limit(100)
            ->get();

        $content = "CERTIFICATES LOG\n";
        $content .= "Generated: " . Carbon::now()->format('Y-m-d H:i:s') . "\n\n";
        $content .= str_pad("Certificate #", 20) . str_pad("Tool", 30) . str_pad("Date", 15) . "Technician\n";
        $content .= str_repeat("-", 80) . "\n";

        foreach ($certificates as $cert) {
            $content .= str_pad($cert->certificate_number, 20) . 
                       str_pad(substr($cert->tool->name, 0, 28), 30) . 
                       str_pad($cert->calibration_date->format('Y-m-d'), 15) . 
                       ($cert->technician->name ?? 'N/A') . "\n";
        }

        return response($content)
            ->header('Content-Type', 'text/plain')
            ->header('Content-Disposition', 'attachment; filename="certificates-log.txt"');
    }

    private function generateCsv($data)
    {
        $callback = function() use ($data) {
            $file = fopen('php://output', 'w');
            
            // Add headers
            fputcsv($file, ['Part Number', 'Name', 'Stock', 'Cost', 'Value']);
            
            // Add data
            foreach ($data['parts'] as $part) {
                fputcsv($file, [
                    $part->part_number,
                    $part->name,
                    $part->stock_quantity,
                    $part->cost,
                    $part->stock_quantity * $part->cost
                ]);
            }
            
            fclose($file);
        };
        
        return response()->stream($callback, 200, [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="inventory-value-report.csv"',
        ]);
    }
}