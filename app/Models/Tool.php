<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Carbon\Carbon;

class Tool extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'type',
        'manufacturer',
        'model',
        'serial_number',
        'range_min',
        'range_max',
        'unit',
        'accuracy',
        'status',
        'calibration_frequency_days',
        'last_calibration_date',
        'next_calibration_date',
        'location',
        'notes',
    ];

    protected $casts = [
        'range_min' => 'decimal:2',
        'range_max' => 'decimal:2',
        'last_calibration_date' => 'date',
        'next_calibration_date' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function calibrationJobs(): HasMany
    {
        return $this->hasMany(CalibrationJob::class);
    }

    public function updateCalibrationDates(?Carbon $calibrationDate = null): void
    {
        $calibrationDate = $calibrationDate ?? Carbon::now();
        
        $this->last_calibration_date = $calibrationDate;
        $this->next_calibration_date = $calibrationDate->copy()->addDays($this->calibration_frequency_days);
        $this->save();
    }

    public function isDueForCalibration(): bool
    {
        if (!$this->next_calibration_date) {
            return true;
        }
        
        return Carbon::now()->gte($this->next_calibration_date);
    }

    public function daysUntilDue(): ?int
    {
        if (!$this->next_calibration_date) {
            return null;
        }
        
        return Carbon::now()->diffInDays($this->next_calibration_date, false);
    }
}