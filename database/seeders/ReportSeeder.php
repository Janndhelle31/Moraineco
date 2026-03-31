<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Report;
use App\Models\CalibrationJob;
use App\Models\Tool;
use App\Models\Customer;
use App\Models\Part;
use Carbon\Carbon;

class ReportSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing reports
        Report::truncate();

        // Get real statistics from database
        $totalCalibrations = CalibrationJob::count();
        $completedThisMonth = CalibrationJob::whereMonth('completed_date', Carbon::now()->month)
            ->whereYear('completed_date', Carbon::now()->year)
            ->count();
        $overdueCount = CalibrationJob::where('status', '!=', 'completed')
            ->where('due_date', '<', Carbon::now())
            ->count();
        $toolsCount = Tool::count();
        $customersCount = Customer::count();

        // Calculate inventory value from parts
        $parts = Part::all();
        $partsCount = $parts->count();
        $inventoryValue = $parts->sum(function ($part) {
            return $part->cost * $part->stock_quantity;
        });

        // Calculate low stock count
        $lowStockCount = $parts->filter(function ($part) {
            return $part->isLowStock();
        })->count();

        // Calculate trends
        $sixMonthTotal = CalibrationJob::where('created_at', '>=', Carbon::now()->subMonths(6))->count();
        $previousSixMonthTotal = CalibrationJob::whereBetween('created_at', [
            Carbon::now()->subMonths(12),
            Carbon::now()->subMonths(6)
        ])->count();
        
        $growthRate = $previousSixMonthTotal > 0 
            ? round((($sixMonthTotal - $previousSixMonthTotal) / $previousSixMonthTotal) * 100, 1)
            : 100;

        $certificatesCount = CalibrationJob::whereNotNull('certificate_number')->count();
        $certificatesThisMonth = CalibrationJob::whereNotNull('certificate_number')
            ->whereMonth('created_at', Carbon::now()->month)
            ->whereYear('created_at', Carbon::now()->year)
            ->count();

        // Get average jobs per customer
        $avgJobsPerCustomer = $customersCount > 0 
            ? round($totalCalibrations / $customersCount, 1) 
            : 0;

        $reports = [
            [
                'title' => 'Calibration Summary',
                'description' => 'Overview of all calibration activities with status breakdown',
                'type' => 'calibration-summary',
                'icon' => 'BarChart3',
                'color' => 'text-blue-500',
                'bg_color' => 'bg-blue-100',
                'route' => '/reports/calibration-summary',
                'stats' => [
                    ['label' => 'Total', 'value' => $totalCalibrations],
                    ['label' => 'This Month', 'value' => $completedThisMonth],
                ],
                'sort_order' => 10,
            ],
            [
                'title' => 'Inventory Value Report',
                'description' => 'Current stock value, movement analysis, and low stock alerts',
                'type' => 'inventory-value',
                'icon' => 'Package',
                'color' => 'text-green-500',
                'bg_color' => 'bg-green-100',
                'route' => '/reports/inventory-value',
                'stats' => [
                    ['label' => 'Total Value', 'value' => '$' . number_format($inventoryValue, 2)],
                    ['label' => 'Parts Count', 'value' => $partsCount],
                    ['label' => 'Low Stock', 'value' => $lowStockCount],
                ],
                'sort_order' => 20,
            ],
            [
                'title' => 'Customer History',
                'description' => 'Customer service history, vehicles, and calibration statistics',
                'type' => 'customer-history',
                'icon' => 'Users',
                'color' => 'text-purple-500',
                'bg_color' => 'bg-purple-100',
                'route' => '/reports/customer-history',
                'stats' => [
                    ['label' => 'Active Customers', 'value' => $customersCount],
                    ['label' => 'Avg Jobs/Customer', 'value' => $avgJobsPerCustomer],
                ],
                'sort_order' => 30,
            ],
            [
                'title' => 'Tool Utilization',
                'description' => 'Tool usage frequency, calibration status, and maintenance schedule',
                'type' => 'tool-utilization',
                'icon' => 'Wrench',
                'color' => 'text-orange-500',
                'bg_color' => 'bg-orange-100',
                'route' => '/reports/tool-utilization',
                'stats' => [
                    ['label' => 'Active Tools', 'value' => $toolsCount],
                    ['label' => 'Overdue', 'value' => $overdueCount],
                ],
                'sort_order' => 40,
            ],
            [
                'title' => 'Monthly Trends',
                'description' => 'Monthly calibration trends, revenue analysis, and growth metrics',
                'type' => 'trends',
                'icon' => 'TrendingUp',
                'color' => 'text-pink-500',
                'bg_color' => 'bg-pink-100',
                'route' => '/reports/trends',
                'stats' => [
                    ['label' => '6 Month Total', 'value' => $sixMonthTotal],
                    ['label' => 'Growth', 'value' => ($growthRate >= 0 ? '+' : '') . $growthRate . '%'],
                ],
                'sort_order' => 50,
            ],
            [
                'title' => 'Certificate Log',
                'description' => 'Complete log of all calibration certificates issued',
                'type' => 'certificates',
                'icon' => 'FileText',
                'color' => 'text-indigo-500',
                'bg_color' => 'bg-indigo-100',
                'route' => '/reports/certificates',
                'stats' => [
                    ['label' => 'Certificates', 'value' => $certificatesCount],
                    ['label' => 'This Month', 'value' => $certificatesThisMonth],
                ],
                'sort_order' => 60,
            ],
        ];

        // Insert reports
        foreach ($reports as $report) {
            Report::create($report);
        }

        // Create additional report types (inactive examples)
        $additionalReports = [
            [
                'title' => 'Technician Performance',
                'description' => 'Analysis of technician productivity and calibration accuracy',
                'type' => 'technician-performance',
                'icon' => 'Users',
                'color' => 'text-cyan-500',
                'bg_color' => 'bg-cyan-100',
                'route' => '/reports/technician-performance',
                'stats' => [
                    ['label' => 'Active Techs', 'value' => 8],
                    ['label' => 'Avg Jobs/Tech', 'value' => 24],
                ],
                'is_active' => false,
                'sort_order' => 70,
            ],
            [
                'title' => 'Revenue Analysis',
                'description' => 'Detailed revenue breakdown by service type and customer',
                'type' => 'revenue-analysis',
                'icon' => 'DollarSign',
                'color' => 'text-emerald-500',
                'bg_color' => 'bg-emerald-100',
                'route' => '/reports/revenue-analysis',
                'stats' => [
                    ['label' => 'Monthly Revenue', 'value' => '$45,230'],
                    ['label' => 'YoY Growth', 'value' => '+18.3%'],
                ],
                'is_active' => false,
                'sort_order' => 80,
            ],
        ];

        foreach ($additionalReports as $report) {
            Report::create($report);
        }

        $this->command->info('Reports seeded successfully!');
        $this->command->info('Total inventory value: $' . number_format($inventoryValue, 2));
        $this->command->info('Parts count: ' . $partsCount);
        $this->command->info('Low stock items: ' . $lowStockCount);
    }
}