<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Report extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'type',
        'icon',
        'color',
        'bg_color',
        'route',
        'stats',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'stats' => 'array',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected static function booted()
    {
        static::saved(function () {
            Cache::forget('active_reports');
        });

        static::deleted(function () {
            Cache::forget('active_reports');
        });
    }

    /**
     * Scope a query to only include active reports.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope a query to order by sort_order.
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('sort_order');
    }

    /**
     * Get all active reports with caching.
     */
    public static function getActiveReports()
    {
        return Cache::remember('active_reports', 3600, function () {
            return self::active()->ordered()->get();
        });
    }

    /**
     * Get the full route URL.
     */
    public function getRouteUrlAttribute()
    {
        return url($this->route);
    }

    /**
     * Get icon class with default.
     */
    public function getIconClassAttribute()
    {
        return $this->icon ?? 'FileText';
    }
}