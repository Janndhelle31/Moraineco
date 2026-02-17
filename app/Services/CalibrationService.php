<?php

namespace App\Services;

use App\Models\Tool;
use App\Models\CalibrationJob;
use App\Models\User;
use App\Models\Setting;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class CalibrationService
{
    /**
     * Schedule calibration for a tool
     */
    public function scheduleCalibration(Tool $tool, ?Carbon $date = null): CalibrationJob
    {
        $settings = Setting::get('calibration');
        $date = $date ?? Carbon::now();
        
        $dueDate = $date->copy()->addDays($tool->calibration_frequency_days);
        
        return DB::transaction(function () use ($tool, $date, $dueDate) {
            // Get available technician (simplified - you might want more complex logic)
            $technician = User::where('role', 'technician')->first();
            
            $job = CalibrationJob::create([
                'tool_id' => $tool->id,
                'technician_id' => $technician->id,
                'calibration_date' => $date,
                'due_date' => $dueDate,
                'status' => 'pending',
            ]);
            
            // Update tool status
            $tool->update(['status' => 'under_maintenance']);
            
            return $job;
        });
    }

    /**
     * Check for tools due for calibration
     */
    public function checkDueCalibrations(): array
    {
        $settings = Setting::get('calibration');
        $reminderDays = $settings['reminder_days'] ?? 30;
        
        $dueTools = Tool::where('next_calibration_date', '<=', Carbon::now()->addDays($reminderDays))
            ->where('status', 'active')
            ->get();
        
        $overdueTools = $dueTools->filter(function ($tool) {
            return Carbon::now()->gt($tool->next_calibration_date);
        });
        
        $upcomingTools = $dueTools->filter(function ($tool) {
            return Carbon::now()->lte($tool->next_calibration_date);
        });
        
        return [
            'overdue' => $overdueTools,
            'upcoming' => $upcomingTools,
            'total' => $dueTools->count(),
        ];
    }

    /**
     * Generate calibration certificate
     */
    public function generateCertificate(CalibrationJob $job): array
    {
        $settings = Setting::get('calibration');
        $prefix = $settings['certificate_prefix'] ?? 'CERT-';
        
        $certificateNumber = $prefix . date('Ymd') . '-' . str_pad($job->id, 5, '0', STR_PAD_LEFT);
        
        $certificate = [
            'certificate_number' => $certificateNumber,
            'job_number' => $job->job_number,
            'tool' => [
                'name' => $job->tool->name,
                'manufacturer' => $job->tool->manufacturer,
                'model' => $job->tool->model,
                'serial_number' => $job->tool->serial_number,
            ],
            'calibration_date' => $job->calibration_date->format('Y-m-d'),
            'due_date' => $job->due_date->format('Y-m-d'),
            'technician' => $job->technician->name,
            'readings' => [
                'as_found' => $job->as_found_readings,
                'as_left' => $job->as_left_readings,
            ],
            'result' => $job->is_within_tolerance ? 'PASS' : 'FAIL',
            'generated_at' => Carbon::now()->format('Y-m-d H:i:s'),
        ];
        
        // Save certificate number to job
        $job->update(['certificate_number' => $certificateNumber]);
        
        return $certificate;
    }
}