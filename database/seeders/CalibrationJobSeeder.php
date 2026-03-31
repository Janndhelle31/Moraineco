<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\CalibrationJob;
use App\Models\Tool;
use App\Models\User;
use App\Models\Customer;
use App\Models\Vehicle;
use Carbon\Carbon;
use Illuminate\Support\Str;

class CalibrationJobSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Check if required data exists
        $tools = Tool::all();
        $technicians = User::where('role', 'technician')->get() ?? User::all(); // Fallback to all users if no technicians
        
        if ($technicians->isEmpty()) {
            $technicians = User::all(); // Try to get any users
        }

        $customers = Customer::all();
        $vehicles = Vehicle::all();

        if ($tools->isEmpty()) {
            $this->command->error('No tools found. Please run ToolSeeder first.');
            return;
        }

        if ($technicians->isEmpty()) {
            $this->command->error('No users found. Please create users first.');
            return;
        }

        // Sample completed jobs with various statuses
        $jobs = [
            // Completed job - within tolerance
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'completed',
                'calibration_date' => Carbon::now()->subDays(15),
                'due_date' => Carbon::now()->addDays(165), // 180 days from calibration
                'completed_date' => Carbon::now()->subDays(15),
                'as_found_readings' => json_encode([
                    'reading_1' => 49.8,
                    'reading_2' => 50.1,
                    'reading_3' => 50.0,
                    'average' => 49.97,
                    'deviation' => 0.03,
                    'unit' => 'ft-lb'
                ]),
                'as_left_readings' => json_encode([
                    'reading_1' => 50.0,
                    'reading_2' => 50.0,
                    'reading_3' => 50.0,
                    'average' => 50.0,
                    'deviation' => 0.00,
                    'unit' => 'ft-lb'
                ]),
                'is_within_tolerance' => true,
                'certificate_number' => 'CERT-' . Str::random(10),
                'notes' => 'All readings within spec. Tool calibrated successfully.',
                'created_at' => Carbon::now()->subDays(20),
                'updated_at' => Carbon::now()->subDays(15),
            ],

            // Completed job - out of tolerance, required adjustment
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'completed',
                'calibration_date' => Carbon::now()->subDays(30),
                'due_date' => Carbon::now()->addDays(150), // 180 days from calibration
                'completed_date' => Carbon::now()->subDays(29), // Took 1 day to adjust
                'as_found_readings' => json_encode([
                    'reading_1' => 52.3,
                    'reading_2' => 52.1,
                    'reading_3' => 52.4,
                    'average' => 52.27,
                    'deviation' => 2.27,
                    'unit' => 'ft-lb',
                    'tolerance_limit' => '±1%'
                ]),
                'as_left_readings' => json_encode([
                    'reading_1' => 50.0,
                    'reading_2' => 49.9,
                    'reading_3' => 50.1,
                    'average' => 50.0,
                    'deviation' => 0.07,
                    'unit' => 'ft-lb',
                    'adjustment_made' => 'Calibration adjustment performed'
                ]),
                'is_within_tolerance' => true,
                'certificate_number' => 'CERT-' . Str::random(10),
                'notes' => 'Found out of tolerance. Adjusted and now within spec.',
                'created_at' => Carbon::now()->subDays(35),
                'updated_at' => Carbon::now()->subDays(29),
            ],

            // Completed job - precision calibration with detailed readings
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->where('type', 'Multimeter')->first()?->id ?? $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'completed',
                'calibration_date' => Carbon::now()->subDays(45),
                'due_date' => Carbon::now()->addDays(320), // 365 days from calibration
                'completed_date' => Carbon::now()->subDays(45),
                'as_found_readings' => json_encode([
                    'dc_voltage' => [
                        '10V' => 9.998,
                        '5V' => 5.001,
                        '1V' => 1.000,
                        '100mV' => 99.98
                    ],
                    'ac_voltage' => [
                        '10V' => 9.995,
                        '5V' => 5.002,
                        '1V' => 0.999
                    ],
                    'resistance' => [
                        '10kΩ' => 9.998,
                        '1kΩ' => 1.001,
                        '100Ω' => 99.9
                    ],
                    'temperature' => 'Within spec',
                    'unit' => 'V, Ω'
                ]),
                'as_left_readings' => json_encode([
                    'dc_voltage' => [
                        '10V' => 10.000,
                        '5V' => 5.000,
                        '1V' => 1.000,
                        '100mV' => 100.00
                    ],
                    'ac_voltage' => [
                        '10V' => 10.000,
                        '5V' => 5.000,
                        '1V' => 1.000
                    ],
                    'resistance' => [
                        '10kΩ' => 10.000,
                        '1kΩ' => 1.000,
                        '100Ω' => 100.0
                    ],
                    'temperature' => 'Within spec',
                    'unit' => 'V, Ω'
                ]),
                'is_within_tolerance' => true,
                'certificate_number' => 'CERT-' . Str::random(10),
                'notes' => 'Comprehensive calibration performed. All ranges within spec.',
                'created_at' => Carbon::now()->subDays(50),
                'updated_at' => Carbon::now()->subDays(45),
            ],

            // In-progress job
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'in_progress',
                'calibration_date' => Carbon::now()->subDays(1),
                'due_date' => Carbon::now()->addDays(179), // Always set due_date
                'completed_date' => null,
                'as_found_readings' => json_encode([
                    'initial_check' => 'Preliminary readings being taken',
                    'temperature' => '23.5°C',
                    'humidity' => '45%'
                ]),
                'as_left_readings' => null,
                'is_within_tolerance' => null,
                'certificate_number' => null,
                'notes' => 'Calibration in progress. Preliminary checks completed.',
                'created_at' => Carbon::now()->subDays(1),
                'updated_at' => Carbon::now(),
            ],

            // Pending job
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'pending',
                'calibration_date' => Carbon::now()->addDays(5),
                'due_date' => Carbon::now()->addDays(185), // Always set due_date
                'completed_date' => null,
                'as_found_readings' => null,
                'as_left_readings' => null,
                'is_within_tolerance' => null,
                'certificate_number' => null,
                'notes' => 'Scheduled for next week.',
                'created_at' => Carbon::now()->subDays(2),
                'updated_at' => Carbon::now()->subDays(2),
            ],

            // Cancelled job - FIXED: Added due_date
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'cancelled',
                'calibration_date' => Carbon::now()->subDays(10),
                'due_date' => Carbon::now()->addDays(170), // FIXED: Added due_date
                'completed_date' => null,
                'as_found_readings' => null,
                'as_left_readings' => null,
                'is_within_tolerance' => null,
                'certificate_number' => null,
                'notes' => 'Cancelled due to customer rescheduling.',
                'created_at' => Carbon::now()->subDays(15),
                'updated_at' => Carbon::now()->subDays(10),
            ],

            // Overdue job
            [
                'job_number' => 'JOB-' . Str::random(8),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() ? $vehicles->random()->id : null,
                'status' => 'pending',
                'calibration_date' => Carbon::now()->subDays(200),
                'due_date' => Carbon::now()->subDays(20), // Overdue date
                'completed_date' => null,
                'as_found_readings' => null,
                'as_left_readings' => null,
                'is_within_tolerance' => null,
                'certificate_number' => null,
                'notes' => 'OVERDUE: Calibration past due date.',
                'created_at' => Carbon::now()->subMonths(7),
                'updated_at' => Carbon::now()->subDays(20),
            ],
        ];

        // Insert the sample jobs
        foreach ($jobs as $job) {
            CalibrationJob::create($job);
        }

        // Create additional random jobs
        $additionalJobs = [];
        for ($i = 0; $i < 25; $i++) {
            $status = $this->getRandomStatus();
            $calibrationDate = $this->generateCalibrationDate($status);
            $dueDays = rand(90, 365);
            
            $job = [
                'job_number' => 'JOB-' . strtoupper(Str::random(8)),
                'tool_id' => $tools->random()->id,
                'technician_id' => $technicians->random()->id,
                'customer_id' => $customers->isNotEmpty() && rand(0, 1) ? $customers->random()->id : null,
                'vehicle_id' => $vehicles->isNotEmpty() && rand(0, 1) ? $vehicles->random()->id : null,
                'status' => $status,
                'calibration_date' => $calibrationDate,
                'due_date' => $calibrationDate ? Carbon::parse($calibrationDate)->addDays($dueDays) : Carbon::now()->addDays($dueDays), // FIXED: Always set due_date
                'completed_date' => $status === 'completed' ? $calibrationDate : null,
                'as_found_readings' => $status === 'completed' ? $this->generateRandomReadings('as_found') : null,
                'as_left_readings' => $status === 'completed' ? $this->generateRandomReadings('as_left') : null,
                'is_within_tolerance' => $status === 'completed' ? (rand(0, 10) > 2) : null, // 80% within tolerance
                'certificate_number' => $status === 'completed' ? 'CERT-' . strtoupper(Str::random(10)) : null,
                'notes' => rand(0, 3) ? $this->generateRandomNote($status) : null,
                'created_at' => $calibrationDate ? Carbon::parse($calibrationDate)->subDays(rand(1, 10)) : Carbon::now()->subDays(rand(1, 30)),
                'updated_at' => $calibrationDate ? Carbon::parse($calibrationDate) : Carbon::now(),
            ];

            // For in_progress jobs, set calibration date to today or recent
            if ($status === 'in_progress') {
                $job['calibration_date'] = Carbon::now();
                $job['due_date'] = Carbon::now()->addDays($dueDays);
            }

            // For cancelled jobs, still set a due_date
            if ($status === 'cancelled') {
                $job['due_date'] = Carbon::now()->addDays($dueDays);
            }

            $additionalJobs[] = $job;
        }

        // Insert additional jobs in chunks
        foreach (array_chunk($additionalJobs, 10) as $chunk) {
            CalibrationJob::insert($chunk);
        }

        $this->command->info('Calibration jobs seeded successfully!');
    }

    /**
     * Get random status with weighted distribution
     */
    private function getRandomStatus(): string
    {
        $rand = rand(1, 100);
        
        if ($rand <= 50) return 'completed';      // 50% completed
        if ($rand <= 70) return 'pending';        // 20% pending
        if ($rand <= 85) return 'in_progress';    // 15% in progress
        if ($rand <= 95) return 'cancelled';      // 10% cancelled
        return 'pending';                          // 5% (fallback)
    }

    /**
     * Generate calibration date based on status
     */
    private function generateCalibrationDate(string $status)
    {
        switch ($status) {
            case 'completed':
                return Carbon::now()->subDays(rand(1, 180));
            case 'in_progress':
                return Carbon::now();
            case 'pending':
                return Carbon::now()->addDays(rand(1, 30));
            case 'cancelled':
                return Carbon::now()->subDays(rand(1, 60));
            default:
                return Carbon::now()->subDays(rand(1, 90));
        }
    }

    /**
     * Generate random calibration readings
     */
    private function generateRandomReadings(string $type): string
    {
        $readings = [];
        
        if (rand(0, 1)) {
            // Simple readings
            $readings = [
                'reading_1' => round(49.5 + (rand(0, 100) / 100), 2),
                'reading_2' => round(50.0 + (rand(0, 100) / 100), 2),
                'reading_3' => round(50.2 + (rand(0, 100) / 100), 2),
                'average' => 0, // Will calculate
                'unit' => 'ft-lb'
            ];
            $readings['average'] = round(($readings['reading_1'] + $readings['reading_2'] + $readings['reading_3']) / 3, 2);
        } else {
            // Detailed multi-point readings
            $readings = [
                'points' => [
                    '10%' => round(9.8 + (rand(0, 40) / 100), 2),
                    '25%' => round(24.9 + (rand(0, 20) / 100), 2),
                    '50%' => round(50.0 + (rand(0, 30) / 100), 2),
                    '75%' => round(74.9 + (rand(0, 20) / 100), 2),
                    '100%' => round(99.8 + (rand(0, 40) / 100), 2),
                ],
                'linearity' => round(99.5 + (rand(0, 49) / 100), 2) . '%',
                'repeatability' => round(0.1 + (rand(0, 20) / 100), 2),
                'unit' => 'ft-lb'
            ];
        }

        // Add type-specific notes
        if ($type === 'as_found' && rand(0, 10) > 7) {
            $readings['deviation'] = round(1.5 + (rand(0, 50) / 100), 2);
            $readings['note'] = 'Found slightly out of tolerance';
        }

        return json_encode($readings);
    }

    /**
     * Generate random note based on status
     */
    private function generateRandomNote(string $status): string
    {
        $notes = [
            'completed' => [
                'Calibration completed successfully.',
                'All readings within manufacturer specifications.',
                'Certificate generated and filed.',
                'Tool calibrated and returned to service.',
                'Minor adjustments made during calibration.',
                'Calibration verified with master standard.',
            ],
            'pending' => [
                'Awaiting technician assignment.',
                'Scheduled for next available slot.',
                'Customer confirmed appointment.',
                'Tool received, waiting in queue.',
                'Parts on order before calibration.',
            ],
            'in_progress' => [
                'Currently on the calibration bench.',
                'Preliminary readings being taken.',
                'Warm-up cycle in progress.',
                'Stabilization period ongoing.',
                'Multi-point calibration in progress.',
            ],
            'cancelled' => [
                'Cancelled at customer request.',
                'Rescheduled for later date.',
                'Tool not available for calibration.',
                'Customer cancelled due to emergency.',
            ]
        ];

        $statusNotes = $notes[$status] ?? ['No additional notes.'];
        return $statusNotes[array_rand($statusNotes)];
    }
}