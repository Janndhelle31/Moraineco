<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CalibrationJobRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'tool_id' => 'required|exists:tools,id',
            'technician_id' => 'required|exists:users,id',
            'customer_id' => 'nullable|exists:customers,id',
            'vehicle_id' => 'nullable|exists:vehicles,id',
            'calibration_date' => 'required|date',
            'due_date' => 'required|date|after_or_equal:calibration_date',
            'notes' => 'nullable|string',
        ];
    }
}