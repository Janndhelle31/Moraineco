<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Inertia\Inertia;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index()
    {
        return Inertia::render('Settings/Index', [
            'settings' => [
                'company' => Setting::get('company'),
                'calibration' => Setting::get('calibration'),
                'notifications' => Setting::get('notifications'),
                'system' => Setting::get('system'),
            ],
        ]);
    }

    public function update(Request $request, $section)
    {
        $validated = $request->validate([
            'company' => 'sometimes|array',
            'company.name' => 'sometimes|string|max:255',
            'company.address' => 'sometimes|string',
            'company.phone' => 'sometimes|string|max:20',
            'company.email' => 'sometimes|email|max:255',
            'company.website' => 'sometimes|url|max:255',
            'company.tax_id' => 'sometimes|string|max:50',
            
            'calibration' => 'sometimes|array',
            'calibration.default_frequency' => 'sometimes|integer|min:1',
            'calibration.reminder_days' => 'sometimes|integer|min:1',
            'calibration.auto_schedule' => 'sometimes|boolean',
            'calibration.certificate_prefix' => 'sometimes|string|max:20',
            'calibration.tolerance_warning' => 'sometimes|boolean',
            
            'notifications' => 'sometimes|array',
            'notifications.email_alerts' => 'sometimes|boolean',
            'notifications.due_soon_days' => 'sometimes|integer|min:1',
            'notifications.overdue_alert' => 'sometimes|boolean',
            'notifications.report_auto_generate' => 'sometimes|boolean',
            
            'system' => 'sometimes|array',
            'system.date_format' => 'sometimes|in:MM/DD/YYYY,DD/MM/YYYY,YYYY-MM-DD',
            'system.time_format' => 'sometimes|in:12h,24h',
            'system.currency' => 'sometimes|string|size:3',
            'system.language' => 'sometimes|in:en,es,fr,de',
        ]);

        if (isset($validated[$section])) {
            Setting::set($section, $validated[$section]);
        }

        return redirect()->back()
            ->with('success', 'Settings updated successfully.');
    }

    public function updateCompany(Request $request)
    {
        return $this->update($request, 'company');
    }

    public function updateCalibration(Request $request)
    {
        return $this->update($request, 'calibration');
    }
}