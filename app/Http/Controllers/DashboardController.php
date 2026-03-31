<?php

namespace App\Http\Controllers;

use App\Models\Tool;
use App\Models\Customer;
use App\Models\Part;
use App\Models\CalibrationJob;
use Carbon\Carbon;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // Tool Statistics
        $totalTools = Tool::count();
        $activeTools = Tool::where('status', 'active')->count();
        $dueThisMonth = Tool::where('next_calibration_date', '<=', Carbon::now()->addDays(30))
            ->where('next_calibration_date', '>', Carbon::now())
            ->where('status', 'active')
            ->count();
        $overdueCalibrations = Tool::where('next_calibration_date', '<', Carbon::now())
            ->where('status', 'active')
            ->count();

        // Job Statistics
        $pendingJobs = CalibrationJob::where('status', 'pending')->count();
        $completedThisMonth = CalibrationJob::where('status', 'completed')
            ->whereMonth('completed_date', Carbon::now()->month)
            ->whereYear('completed_date', Carbon::now()->year)
            ->count();
        
        // Calculate calibration success rate
        $totalCompleted = CalibrationJob::where('status', 'completed')->count();
        $withinTolerance = CalibrationJob::where('status', 'completed')
            ->where('is_within_tolerance', true)
            ->count();
        $calibrationSuccessRate = $totalCompleted > 0 
            ? round(($withinTolerance / $totalCompleted) * 100) 
            : 100;

        // Customer & Parts Statistics
        $totalCustomers = Customer::count();
        $totalParts = Part::count();
        $lowStockParts = Part::whereRaw('stock_quantity <= min_stock_level')->count();

        return Inertia::render('dashboard', [
            'stats' => [
                'totalTools' => $totalTools,
                'activeTools' => $activeTools,
                'overdueCalibrations' => $overdueCalibrations,
                'dueThisMonth' => $dueThisMonth,
                'totalParts' => $totalParts,
                'lowStockParts' => $lowStockParts,
                'totalCustomers' => $totalCustomers,
                'pendingJobs' => $pendingJobs,
                'completedThisMonth' => $completedThisMonth,
                'calibrationSuccessRate' => $calibrationSuccessRate,
            ],
            'recentActivities' => $this->getRecentActivities(),
            'upcomingCalibrations' => $this->getUpcomingCalibrations(),
        ]);
    }

    /**
     * Get recent activities from various models
     */
    private function getRecentActivities()
    {
        $activities = collect();

        // Recent calibration completions
        $recentJobs = CalibrationJob::with(['tool', 'technician'])
            ->where('status', 'completed')
            ->latest('completed_date')
            ->limit(5)
            ->get()
            ->map(function ($job) {
                return [
                    'id' => 'job_' . $job->id,
                    'type' => 'calibration',
                    'description' => "Calibration completed for {$job->tool?->name}",
                    'time' => $job->completed_date?->toISOString() ?? now()->toISOString(),
                    'status' => 'completed',
                ];
            });

        // Recent inventory updates
        $recentParts = Part::latest('updated_at')
            ->limit(3)
            ->get()
            ->map(function ($part) {
                $status = $part->stock_quantity <= $part->min_stock_level ? 'low_stock' : 'in_stock';
                return [
                    'id' => 'part_' . $part->id,
                    'type' => 'inventory',
                    'description' => "Part '{$part->name}' stock updated to {$part->stock_quantity}",
                    'time' => $part->updated_at->toISOString(),
                    'status' => $status,
                ];
            });

        // Recent customer registrations
        $recentCustomers = Customer::latest('created_at')
            ->limit(3)
            ->get()
            ->map(function ($customer) {
                return [
                    'id' => 'customer_' . $customer->id,
                    'type' => 'customer',
                    'description' => "New customer '{$customer->name}' registered",
                    'time' => $customer->created_at->toISOString(),
                    'status' => 'new',
                ];
            });

        // Merge and sort by time
        $activities = $activities
            ->concat($recentJobs)
            ->concat($recentParts)
            ->concat($recentCustomers)
            ->sortByDesc('time')
            ->take(10)
            ->values()
            ->toArray();

        return $activities;
    }

    /**
     * Get upcoming calibrations
     */
    private function getUpcomingCalibrations()
    {
        return Tool::where('next_calibration_date', '>', Carbon::now())
            ->where('status', 'active')
            ->orderBy('next_calibration_date')
            ->limit(5)
            ->get()
            ->map(function ($tool) {
                return [
                    'id' => $tool->id,
                    'tool' => $tool->name,
                    'due_date' => $tool->next_calibration_date->format('Y-m-d'),
                    'days_left' => Carbon::now()->diffInDays($tool->next_calibration_date, false),
                ];
            })
            ->toArray();
    }
}