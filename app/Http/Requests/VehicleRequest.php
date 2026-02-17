<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VehicleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'customer_id' => 'required|exists:customers,id',
            'make' => 'required|string|max:100',
            'model' => 'required|string|max:100',
            'year' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'license_plate' => 'required|string|max:20|unique:vehicles,license_plate,' . $this->vehicle?->id,
            'vin' => 'required|string|max:50|unique:vehicles,vin,' . $this->vehicle?->id,
            'engine_type' => 'nullable|string|max:50',
            'transmission' => 'nullable|string|max:50',
            'notes' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'license_plate.unique' => 'This license plate is already registered.',
            'vin.unique' => 'This VIN is already registered.',
        ];
    }
}