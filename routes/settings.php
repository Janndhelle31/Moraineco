<?php

use App\Http\Controllers\Settings\PasswordController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\TwoFactorAuthenticationController;
use App\Http\Controllers\Settings\CenterController; // New
use App\Http\Controllers\Settings\BackupController; // New
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('auth')->group(function () {
    Route::redirect('settings', '/settings/profile');

    // --- Standard Profile Settings ---
    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('settings/password', [PasswordController::class, 'edit'])->name('user-password.edit');
    Route::put('settings/password', [PasswordController::class, 'update'])
        ->middleware('throttle:6,1')
        ->name('user-password.update');


    Route::get('settings/two-factor', [TwoFactorAuthenticationController::class, 'show'])
        ->name('two-factor.show');

    // --- Moraineco Center Specific Settings ---

    // Center Identity (Name, Address, Accreditation)
    Route::get('settings/center', [CenterController::class, 'edit'])->name('center.edit');
    Route::patch('settings/center', [CenterController::class, 'update'])->name('center.update');
    Route::get('settings/sync', function () {
         return Inertia::render('settings/sync');
    })->name('sync.edit');
    // Certificate Templates & Signatures
    Route::get('settings/certificates', function () {
        return Inertia::render('settings/certificates');
    })->name('certificates.edit');
    
    // Database Management (Backups for Offline Use)
    Route::get('settings/backup', [BackupController::class, 'index'])->name('backup.index');
    Route::post('settings/backup/download', [BackupController::class, 'download'])->name('backup.download');
});