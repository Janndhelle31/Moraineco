<?php

namespace App\Http\Controllers;

use App\Models\Tool;
use App\Models\Customer;
use App\Models\Part;
use App\Models\CalibrationJob;
use Carbon\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalTools = Tool::count();
        $toolsDueForCalibration = Tool::where('next_calibration_date', '<=', Carbon::now()->addDays(7))
            ->where('status', 'active')
            ->count();
        $overdueCalibrations = Tool::where('next_calibration_date', '<', Carbon::now())
            ->where('status', 'active')
            ->count();
        $activeJobs = CalibrationJob::whereIn('status', ['pending', 'in_progress'])->count();
        $totalCustomers = Customer::count();
        $lowStockParts = Part::whereRaw('stock_quantity <= min_stock_level')->count();

        $recentCalibrations = CalibrationJob::with('tool')
            ->where('status', 'completed')
            ->latest('completed_date')
            ->limit(5)
            ->get()
            ->map(function ($job) {
                return [
                    'id' => $job->id,
                    'tool_name' => $job->tool->name,
                    'status' => $job->status,
                    'date' => $job->completed_date->format('Y-m-d'),
                ];
            });

        $upcomingCalibrations = Tool::where('next_calibration_date', '<=', Carbon::now()->addDays(7))
            ->where('next_calibration_date', '>', Carbon::now())
            ->where('status', 'active')
            ->limit(5)
            ->get()
            ->map(function ($tool) {
                return [
                    'id' => $tool->id,
                    'tool_name' => $tool->name,
                    'due_date' => $tool->next_calibration_date->format('Y-m-d'),
                ];
            });

        return Inertia::render('dashboard', [
            'stats' => [
                'totalTools' => $totalTools,
                'toolsDueForCalibration' => $toolsDueForCalibration,
                'overdueCalibrations' => $overdueCalibrations,
                'activeJobs' => $activeJobs,
                'totalCustomers' => $totalCustomers,
                'lowStockParts' => $lowStockParts,
                'recentCalibrations' => $recentCalibrations,
                'upcomingCalibrations' => $upcomingCalibrations,
            ],
        ]);
    }
}