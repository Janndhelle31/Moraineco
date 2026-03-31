<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PartRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'part_number' => 'required|string|max:100|unique:parts,part_number,' . $this->part,
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|in:engine,transmission,brake,suspension,electrical,body,other',
            'manufacturer' => 'required|string|max:255',
            'vehicle_make' => 'nullable|string|max:100',
            'vehicle_model' => 'nullable|string|max:100',
            'vehicle_year_from' => 'nullable|integer|min:1900|max:' . (date('Y') + 1),
            'vehicle_year_to' => 'nullable|integer|min:1900|max:' . (date('Y') + 1),
            'oem_number' => 'nullable|string|max:100',
            'price' => 'required|numeric|min:0',
            'cost' => 'required|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'min_stock_level' => 'required|integer|min:0',
            'max_stock_level' => 'required|integer|min:0',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ];
    }
}