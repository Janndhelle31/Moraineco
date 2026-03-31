<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ToolRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'type' => 'required|in:torque_wrench,caliper,micrometer,gauge,scanner,other',
            'manufacturer' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'serial_number' => 'nullable|string|max:255|unique:tools,serial_number,' . $this->tool,
            'range_min' => 'nullable|numeric',
            'range_max' => 'nullable|numeric',
            'unit' => 'required|in:nm,ft_lb,mm,inch,psi,bar,other',
            'accuracy' => 'nullable|string|max:100',
            'status' => 'required|in:active,inactive,under_maintenance,retired',
            'calibration_frequency_days' => 'required|integer|min:1',
            'last_calibration_date' => 'nullable|date',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ];
    }
}