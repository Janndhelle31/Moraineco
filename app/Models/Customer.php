<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Customer extends Model
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'type',
        'company',
        'address',
        'city',
        'state',
        'zip',
        'country',
        'status',
        'notes',
    ];

    protected $casts = [
        'type' => 'string',
        'status' => 'string',
    ];

    public function vehicles(): HasMany
    {
        return $this->hasMany(Vehicle::class);
    }

    public function jobs(): HasMany
    {
        return $this->hasMany(CalibrationJob::class);
    }
}