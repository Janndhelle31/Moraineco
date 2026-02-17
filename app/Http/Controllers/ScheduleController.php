<?php

namespace App\Http\Controllers;

use App\Models\CalibrationJob;
use App\Models\Tool;
use App\Models\User;
use App\Services\CalibrationService;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Carbon\Carbon;

class ScheduleController extends Controller
{
    protected CalibrationService $calibrationService;

    public function __construct(CalibrationService $calibrationService)
    {
        $this->calibrationService = $calibrationService;
    }

    /**
     * Display calendar view.
     */
    public function index(Request $request)
    {
        $technicians = User::where('role', 'technician')->get();
        
        return Inertia::render('Schedule/Index', [
            'technicians' => $technicians,
            'defaultView' => $request->get('view', 'month'),
        ]);
    }

    /**
     * Get calendar events.
     */
    public function events(Request $request)
    {
        $request->validate([
            'start' => 'required|date',
            'end' => 'required|date|after:start',
        ]);

        $start = Carbon::parse($request->start);
        $end = Carbon::parse($request->end);

        // Get calibration jobs within date range
        $jobs = CalibrationJob::with(['tool', 'technician', 'customer'])
            ->where(function ($query) use ($start, $end) {
                $query->whereBetween('calibration_date', [$start, $end])
                    ->orWhereBetween('due_date', [$start, $end]);
            })
            ->get();

        // Get tools due for calibration
        $dueTools = Tool::whereBetween('next_calibration_date', [$start, $end])
            ->where('status', 'active')
            ->get();

        $events = [];

        // Add calibration jobs as events
        foreach ($jobs as $job) {
            $color = $this->getEventColor($job->status);
            
            $events[] = [
                'id' => 'job-' . $job->id,
                'title' => "Job: {$job->tool->name}",
                'start' => $job->calibration_date->format('Y-m-d'),
                'end' => $job->due_date->format('Y-m-d'),
                'backgroundColor' => $color,
                'borderColor' => $color,
                'extendedProps' => [
                    'type' => 'calibration',
                    'job_number' => $job->job_number,
                    'tool' => $job->tool->name,
                    'technician' => $job->technician->name,
                    'status' => $job->status,
                    'url' => route('calibration.jobs.show', $job),
                ],
            ];
        }

        // Add due dates as events
        foreach ($dueTools as $tool) {
            if (!$tool->next_calibration_date) continue;
            
            $isOverdue = Carbon::now()->gt($tool->next_calibration_date);
            $color = $isOverdue ? '#ef4444' : '#f59e0b';
            
            $events[] = [
                'id' => 'due-' . $tool->id,
                'title' => "Due: {$tool->name}",
                'start' => $tool->next_calibration_date->format('Y-m-d'),
                'backgroundColor' => $color,
                'borderColor' => $color,
                'extendedProps' => [
                    'type' => 'due',
                    'tool' => $tool->name,
                    'status' => $isOverdue ? 'overdue' : 'upcoming',
                    'url' => route('tools.show', $tool),
                ],
            ];
        }

        return response()->json($events);
    }

    /**
     * Assign technician to job.
     */
    public function assign(Request $request)
    {
        $request->validate([
            'job_id' => 'required|exists:calibration_jobs,id',
            'technician_id' => 'required|exists:users,id',
            'date' => 'required|date',
        ]);

        $job = CalibrationJob::findOrFail($request->job_id);
        
        $job->update([
            'technician_id' => $request->technician_id,
            'calibration_date' => $request->date,
        ]);

        return redirect()->back()->with('success', 'Technician assigned successfully.');
    }

    /**
     * Get schedule overview.
     */
    public function overview(Request $request)
    {
        $start = $request->get('start', Carbon::now()->startOfMonth());
        $end = $request->get('end', Carbon::now()->endOfMonth());

        $stats = [
            'total_jobs' => CalibrationJob::whereBetween('calibration_date', [$start, $end])->count(),
            'completed' => CalibrationJob::whereBetween('completed_date', [$start, $end])->count(),
            'pending' => CalibrationJob::where('status', 'pending')
                ->where('calibration_date', '<=', $end)
                ->count(),
            'overdue' => Tool::where('next_calibration_date', '<', Carbon::now())
                ->where('status', 'active')
                ->count(),
        ];

        $technicianWorkload = User::where('role', 'technician')
            ->withCount(['calibrationJobs' => function ($query) use ($start, $end) {
                $query->whereBetween('calibration_date', [$start, $end]);
            }])
            ->get()
            ->map(function ($tech) {
                return [
                    'id' => $tech->id,
                    'name' => $tech->name,
                    'job_count' => $tech->calibration_jobs_count,
                ];
            });

        return Inertia::render('Schedule/Overview', [
            'stats' => $stats,
            'technicianWorkload' => $technicianWorkload,
            'dateRange' => [
                'start' => $start->format('Y-m-d'),
                'end' => $end->format('Y-m-d'),
            ],
        ]);
    }

    /**
     * Get event color based on status.
     */
    private function getEventColor(string $status): string
    {
        return match ($status) {
            'pending' => '#f59e0b',      // amber
            'in_progress' => '#3b82f6',   // blue
            'completed' => '#10b981',     // green
            'cancelled' => '#6b7280',      // gray
            'failed' => '#ef4444',         // red
            default => '#6b7280',
        };
    }
}