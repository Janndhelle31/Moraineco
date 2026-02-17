<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class CalibrationJob extends Model
{
    use HasFactory;

    protected $table = 'calibration_jobs';

    protected $fillable = [
        'job_number',
        'tool_id',
        'technician_id',
        'customer_id',
        'vehicle_id',
        'status',
        'calibration_date',
        'due_date',
        'completed_date',
        'as_found_readings',
        'as_left_readings',
        'is_within_tolerance',
        'certificate_number',
        'notes',
    ];

    protected $casts = [
        'as_found_readings' => 'array',
        'as_left_readings' => 'array',
        'calibration_date' => 'date',
        'due_date' => 'date',
        'completed_date' => 'date',
        'is_within_tolerance' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($job) {
            if (empty($job->job_number)) {
                $job->job_number = 'JOB-' . strtoupper(Str::random(8));
            }
        });
    }

    public function tool(): BelongsTo
    {
        return $this->belongsTo(Tool::class);
    }

    public function technician(): BelongsTo
    {
        return $this->belongsTo(User::class, 'technician_id');
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function vehicle(): BelongsTo
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function complete(array $readings, bool $withinTolerance): void
    {
        $this->status = 'completed';
        $this->completed_date = now();
        $this->as_found_readings = $readings['as_found'] ?? null;
        $this->as_left_readings = $readings['as_left'] ?? null;
        $this->is_within_tolerance = $withinTolerance;
        
        if (empty($this->certificate_number)) {
            $this->certificate_number = 'CERT-' . strtoupper(Str::random(10));
        }
        
        $this->save();

        // Update tool's calibration dates
        if ($this->tool) {
            $this->tool->updateCalibrationDates($this->calibration_date);
        }
    }
}