<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\CenterUpdateRequest;
use App\Models\Setting; // Ensure you have a Setting model for your table
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CenterController extends Controller
{
    /**
     * Show the center information settings page.
     */
    public function edit(): Response
    {
        // Fetch values from your existing table using the 'key' column
        return Inertia::render('settings/center', [
            'center_data' => [
                'name' => Setting::where('key', 'center_name')->value('value') ?? 'Moraineco Calibration Center',
                'accreditation_no' => Setting::where('key', 'accreditation_no')->value('value'),
                'address' => Setting::where('key', 'center_address')->value('value'),
                'contact_email' => Setting::where('key', 'center_email')->value('value'),
            ],
            'status' => session('status'),
        ]);
    }

    /**
     * Update the center's branding and identity.
     */
    public function update(CenterUpdateRequest $request): RedirectResponse
    {
        $data = $request->validated();

        // Map the form fields to your table's key/value structure
        $mappings = [
            'center_name' => $data['name'],
            'accreditation_no' => $data['accreditation_no'],
            'center_address' => $data['address'],
            'center_email' => $data['contact_email'],
        ];

        foreach ($mappings as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return back()->with('status', 'center-info-updated');
    }
}