<?php

namespace App\Http\Requests\Settings;

use Illuminate\Foundation\Http\FormRequest;

class CenterUpdateRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'accreditation_no' => ['nullable', 'string', 'max:100'],
            'address' => ['nullable', 'string'],
            'contact_email' => ['nullable', 'email'],
        ];
    }
}