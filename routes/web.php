<?php

use App\Http\Controllers\CalibrationJobController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DiscountController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\PartController;
use App\Http\Controllers\ReceiptController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\ToolController;
use App\Http\Controllers\VehicleController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Public routes
Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Protected routes
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Admin and Manager only routes
    Route::middleware(['role:admin,manager'])->group(function () {
        
        // Customers
        Route::resource('customers', CustomerController::class);
        Route::get('customers/{customer}/vehicles', [CustomerController::class, 'vehicles'])->name('customers.vehicles');
        
        // Vehicles
        Route::resource('vehicles', VehicleController::class);
        Route::get('vehicles/{vehicle}/history', [VehicleController::class, 'history'])->name('vehicles.history');
        
        // Tools & Equipment
        Route::resource('tools', ToolController::class);
        Route::get('tools/{tool}/history', [ToolController::class, 'history'])->name('tools.history');
        
        // Parts
        Route::resource('parts', PartController::class);
        Route::get('parts/{part}/measurements', [PartController::class, 'measurements'])->name('parts.measurements');
        
        // Discounts
        Route::resource('discounts', DiscountController::class);
        Route::post('discounts/{discount}/apply', [DiscountController::class, 'apply'])->name('discounts.apply');
        
        // Reports
        Route::prefix('reports')->name('reports.')->group(function () {
            Route::get('/', [ReportController::class, 'index'])->name('index');
            Route::get('/calibration-summary', [ReportController::class, 'calibrationSummary'])->name('calibration-summary');
            Route::get('/inventory-value', [ReportController::class, 'inventoryValue'])->name('inventory-value');
            Route::get('/customer-history', [ReportController::class, 'customerHistory'])->name('customer-history');
            Route::get('/tool-utilization', [ReportController::class, 'toolUtilization'])->name('tool-utilization');
            Route::get('/trends', [ReportController::class, 'trends'])->name('trends');
            Route::get('/certificates', [ReportController::class, 'certificates'])->name('certificates');
            Route::get('/download/{type}', [ReportController::class, 'download'])->name('download');
        });

        // Receipt routes
        Route::prefix('receipts')->name('receipts.')->group(function () {
            Route::get('/', [ReceiptController::class, 'index'])->name('index');
            Route::get('/create', [ReceiptController::class, 'create'])->name('create');
            Route::post('/', [ReceiptController::class, 'store'])->name('store');
            Route::get('/{receipt}', [ReceiptController::class, 'show'])->name('show');
            Route::get('/{receipt}/simple', [ReceiptController::class, 'simple'])->name('simple');
            Route::get('/{receipt}/print', [ReceiptController::class, 'print'])->name('print');
            Route::get('/{receipt}/pdf', [ReceiptController::class, 'downloadPdf'])->name('pdf');
            Route::get('/{receipt}/email', [ReceiptController::class, 'email'])->name('email');
            Route::post('/{receipt}/duplicate', [ReceiptController::class, 'duplicate'])->name('duplicate');
            Route::post('/{receipt}/payments', [ReceiptController::class, 'addPayment'])->name('payments.store');
            Route::post('/{receipt}/cancel', [ReceiptController::class, 'cancel'])->name('cancel');
        });
        
        // Settings
        Route::get('settings', [SettingController::class, 'index'])->name('settings.index');
        Route::post('settings/{section}', [SettingController::class, 'update'])->name('settings.update');
        Route::post('settings/company', [SettingController::class, 'updateCompany'])->name('settings.company');
        Route::post('settings/calibration', [SettingController::class, 'updateCalibration'])->name('settings.calibration');
        
        // Inventory Management (full access)
        Route::post('inventory/adjust', [InventoryController::class, 'adjust'])->name('inventory.adjust');
        Route::get('inventory/transactions', [InventoryController::class, 'transactions'])->name('inventory.transactions');
    });

    // Technicians and above routes
    Route::middleware(['role:admin,manager,technician'])->group(function () {
        
        // Calibration Jobs
        Route::prefix('calibration')->name('calibration.')->group(function () {
            
            // IMPORTANT: Put specific routes BEFORE resource to avoid parameter conflicts
            Route::post('/jobs/{job}/process-payment', [CalibrationJobController::class, 'processPayment'])
                ->name('jobs.process-payment');
            
            // Resource route (this creates index, create, store, show, edit, update, destroy)
            Route::resource('jobs', CalibrationJobController::class)
                ->parameters(['jobs' => 'calibrationJob']);
            
            // Additional job routes (these come after resource)
            Route::put('/jobs/{calibrationJob}/complete', [CalibrationJobController::class, 'complete'])
                ->name('jobs.complete');
            Route::get('/jobs/{calibrationJob}/certificate', [CalibrationJobController::class, 'certificate'])
                ->name('jobs.certificate');
        });
        
        // Tool calibration (technicians can perform calibration)
        Route::post('tools/{tool}/calibrate', [ToolController::class, 'calibrate'])->name('tools.calibrate');
        
        // Inventory Management (view only)
        Route::get('inventory', [InventoryController::class, 'index'])->name('inventory.index');
        Route::get('inventory/low-stock', [InventoryController::class, 'lowStock'])->name('inventory.low-stock');
        Route::get('inventory/part-transactions/{part}', [InventoryController::class, 'partTransactions'])->name('inventory.part-transactions');
        Route::get('inventory/transactions', [InventoryController::class, 'transactions'])->name('inventory.transactions');
        Route::get('inventory/valuation', [InventoryController::class, 'valuation'])->name('inventory.valuation');

        // Schedule routes
        Route::get('schedule/overview', [ScheduleController::class, 'overview'])->name('schedule.overview');
        Route::get('schedule', [ScheduleController::class, 'index'])->name('schedule.index');
        Route::get('schedule/events', [ScheduleController::class, 'events'])->name('schedule.events');
        Route::post('schedule/assign', [ScheduleController::class, 'assign'])->name('schedule.assign');
    });

});

// Include settings routes
require __DIR__.'/settings.php';

// Fallback route for 404
Route::fallback(function () {
    return Inertia::render('errors/404');
});