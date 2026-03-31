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
        'total_amount', // <--- Added this to fix your mass assignment issue
    ];

    protected $casts = [
        'as_found_readings' => 'array',
        'as_left_readings' => 'array',
        'calibration_date' => 'date',
        'due_date' => 'date',
        'completed_date' => 'date',
        'is_within_tolerance' => 'boolean',
        'total_amount' => 'decimal:2', // <--- Cast to decimal for precise currency handling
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

    // --- Relations ---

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

    // --- Helper Methods ---

    /**
     * Mark the job as complete and handle logic.
     * Updated to include amount if passed.
     */
    public function complete(array $readings, bool $withinTolerance, $amount = null): void
    {
        $this->status = 'completed';
        $this->completed_date = now();
        $this->as_found_readings = $readings['as_found'] ?? null;
        $this->as_left_readings = $readings['as_left'] ?? null;
        $this->is_within_tolerance = $withinTolerance;
        
        if ($amount !== null) {
            $this->total_amount = $amount;
        }
        
        if (empty($this->certificate_number)) {
            $this->certificate_number = 'CERT-' . strtoupper(Str::random(10));
        }
        
        $this->save();

        // Update tool's calibration dates
        if ($this->tool) {
            $this->tool->updateCalibrationDates($this->calibration_date);
        }
    }

    /**
     * Scope for completed jobs (Makes your Controller queries cleaner)
     * Usage: CalibrationJob::completed()->sum('total_amount');
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', 'completed');
    }
}