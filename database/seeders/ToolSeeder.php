<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tool;
use Carbon\Carbon;

class ToolSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific tools
        $tools = [
            // Torque Wrenches
            [
                'name' => 'Digital Torque Wrench - 1/2" Drive',
                'type' => 'Torque Wrench',
                'manufacturer' => 'Snap-on',
                'model' => 'ATECH3FR250B',
                'serial_number' => 'SN12345-001',
                'range_min' => 10,
                'range_max' => 250,
                'unit' => 'ft-lb',
                'accuracy' => '±1%',
                'status' => 'active',
                'calibration_frequency_days' => 180,
                'last_calibration_date' => Carbon::now()->subMonths(5),
                'next_calibration_date' => Carbon::now()->addMonth(),
                'location' => 'Tool Bay A-1',
                'notes' => 'Primary torque wrench for ADAS calibration',
            ],
            [
                'name' => 'Precision Torque Wrench - 3/8" Drive',
                'type' => 'Torque Wrench',
                'manufacturer' => 'Matco',
                'model' => 'TWR300',
                'serial_number' => 'MT98765-002',
                'range_min' => 5,
                'range_max' => 100,
                'unit' => 'ft-lb',
                'accuracy' => '±2%',
                'status' => 'active',
                'calibration_frequency_days' => 180,
                'last_calibration_date' => Carbon::now()->subMonths(4),
                'next_calibration_date' => Carbon::now()->addMonths(2),
                'location' => 'Tool Bay A-2',
                'notes' => 'Used for camera mounting brackets',
            ],

            // Multimeters
            [
                'name' => 'Digital Multimeter',
                'type' => 'Multimeter',
                'manufacturer' => 'Fluke',
                'model' => '87V',
                'serial_number' => 'FL87654-003',
                'range_min' => 0,
                'range_max' => 1000,
                'unit' => 'V',
                'accuracy' => '±0.05%',
                'status' => 'active',
                'calibration_frequency_days' => 365,
                'last_calibration_date' => Carbon::now()->subMonths(10),
                'next_calibration_date' => Carbon::now()->addMonths(2),
                'location' => 'Electrical Bench',
                'notes' => 'Industrial multimeter with temperature measurement',
            ],
            [
                'name' => 'Automotive Multimeter',
                'type' => 'Multimeter',
                'manufacturer' => 'OTC',
                'model' => '3840',
                'serial_number' => 'OTC45678-004',
                'range_min' => 0,
                'range_max' => 600,
                'unit' => 'V',
                'accuracy' => '±0.3%',
                'status' => 'maintenance',
                'calibration_frequency_days' => 365,
                'last_calibration_date' => Carbon::now()->subMonths(13),
                'next_calibration_date' => Carbon::now()->subMonth(),
                'location' => 'Service Dept',
                'notes' => 'Needs calibration - overdue',
            ],

            // Oscilloscopes
            [
                'name' => '4-Channel Digital Oscilloscope',
                'type' => 'Oscilloscope',
                'manufacturer' => 'Tektronix',
                'model' => 'TBS2104',
                'serial_number' => 'TK11223-005',
                'range_min' => 0,
                'range_max' => 100,
                'unit' => 'MHz',
                'accuracy' => '±1.5%',
                'status' => 'active',
                'calibration_frequency_days' => 365,
                'last_calibration_date' => Carbon::now()->subMonths(8),
                'next_calibration_date' => Carbon::now()->addMonths(4),
                'location' => 'Diagnostic Station 1',
                'notes' => 'Used for sensor signal analysis',
            ],

            // Pressure Gauges
            [
                'name' => 'Digital Pressure Gauge',
                'type' => 'Pressure Gauge',
                'manufacturer' => 'Ashcroft',
                'model' => 'DG25',
                'serial_number' => 'AS33445-006',
                'range_min' => 0,
                'range_max' => 100,
                'unit' => 'psi',
                'accuracy' => '±0.25%',
                'status' => 'active',
                'calibration_frequency_days' => 90,
                'last_calibration_date' => Carbon::now()->subMonths(2),
                'next_calibration_date' => Carbon::now()->addMonth(),
                'location' => 'Hydraulic Press Area',
                'notes' => 'High precision for brake system testing',
            ],

            // Temperature Calibrators
            [
                'name' => 'Dry Block Temperature Calibrator',
                'type' => 'Temperature Calibrator',
                'manufacturer' => 'Fluke',
                'model' => '9144',
                'serial_number' => 'FL99887-007',
                'range_min' => -25,
                'range_max' => 155,
                'unit' => '°C',
                'accuracy' => '±0.2°C',
                'status' => 'active',
                'calibration_frequency_days' => 180,
                'last_calibration_date' => Carbon::now()->subMonths(3),
                'next_calibration_date' => Carbon::now()->addMonths(3),
                'location' => 'Temperature Lab',
                'notes' => 'Field metrology well',
            ],

            // ADAS Specific Tools
            [
                'name' => 'ADAS Target Frame - Sedan',
                'type' => 'ADAS Target',
                'manufacturer' => 'Bosch',
                'model' => 'DAS 3000',
                'serial_number' => 'BS55443-008',
                'range_min' => null,
                'range_max' => null,
                'unit' => null,
                'accuracy' => '±1mm',
                'status' => 'active',
                'calibration_frequency_days' => 365,
                'last_calibration_date' => Carbon::now()->subMonths(2),
                'next_calibration_date' => Carbon::now()->addMonths(10),
                'location' => 'ADAS Bay 1',
                'notes' => 'Universal target frame for sedans',
            ],
            [
                'name' => 'ADAS Target Frame - SUV',
                'type' => 'ADAS Target',
                'manufacturer' => 'Hunter',
                'model' => 'UltraPro',
                'serial_number' => 'HU22334-009',
                'range_min' => null,
                'range_max' => null,
                'unit' => null,
                'accuracy' => '±1mm',
                'status' => 'active',
                'calibration_frequency_days' => 365,
                'last_calibration_date' => Carbon::now()->subMonths(1),
                'next_calibration_date' => Carbon::now()->addMonths(11),
                'location' => 'ADAS Bay 2',
                'notes' => 'Heavy-duty frame for trucks and SUVs',
            ],
            [
                'name' => 'Laser Distance Measurer',
                'type' => 'Laser Tool',
                'manufacturer' => 'Leica',
                'model' => 'Disto D2',
                'serial_number' => 'LC66778-010',
                'range_min' => 0.05,
                'range_max' => 100,
                'unit' => 'm',
                'accuracy' => '±1.5mm',
                'status' => 'active',
                'calibration_frequency_days' => 180,
                'last_calibration_date' => Carbon::now()->subMonths(4),
                'next_calibration_date' => Carbon::now()->addMonths(2),
                'location' => 'Tool Room',
                'notes' => 'Used for measuring vehicle positioning',
            ],

            // Retired/Damaged Tools
            [
                'name' => 'Analog Multimeter',
                'type' => 'Multimeter',
                'manufacturer' => 'Simpson',
                'model' => '260',
                'serial_number' => 'SP44556-011',
                'range_min' => 0,
                'range_max' => 500,
                'unit' => 'V',
                'accuracy' => '±2%',
                'status' => 'retired',
                'calibration_frequency_days' => 365,
                'last_calibration_date' => Carbon::now()->subYears(2),
                'next_calibration_date' => Carbon::now()->subYears(1),
                'location' => 'Storage',
                'notes' => 'Retired - analog display, kept for backup',
            ],
            [
                'name' => 'Pressure Transducer',
                'type' => 'Pressure Gauge',
                'manufacturer' => 'Omega',
                'model' => 'PX409',
                'serial_number' => 'OM99881-012',
                'range_min' => 0,
                'range_max' => 500,
                'unit' => 'psi',
                'accuracy' => '±0.08%',
                'status' => 'damaged',
                'calibration_frequency_days' => 90,
                'last_calibration_date' => Carbon::now()->subMonths(8),
                'next_calibration_date' => Carbon::now()->subMonths(5),
                'location' => 'Repair Queue',
                'notes' => 'Sensor damaged - awaiting repair quote',
            ],
        ];

        // Insert the tools
        foreach ($tools as $tool) {
            Tool::create($tool);
        }

        // Create additional random tools
        $additionalTools = [];
        for ($i = 0; $i < 20; $i++) {
            $type = $this->getRandomToolType();
            $status = $this->getRandomStatus();
            $lastCalibrationDate = $this->generateRandomCalibrationDate();
            $frequency = $this->getCalibrationFrequency($type);
            
            $additionalTools[] = [
                'name' => $this->generateRandomToolName($type),
                'type' => $type,
                'manufacturer' => $this->generateRandomManufacturer(),
                'model' => $this->generateRandomModel(),
                'serial_number' => $this->generateRandomSerialNumber(),
                'range_min' => $this->generateRandomRangeMin($type),
                'range_max' => $this->generateRandomRangeMax($type),
                'unit' => $this->getUnitForType($type),
                'accuracy' => $this->generateRandomAccuracy($type),
                'status' => $status,
                'calibration_frequency_days' => $frequency,
                'last_calibration_date' => $lastCalibrationDate,
                'next_calibration_date' => $lastCalibrationDate ? 
                    Carbon::parse($lastCalibrationDate)->addDays($frequency) : null,
                'location' => $this->generateRandomLocation(),
                'notes' => rand(0, 1) ? $this->generateRandomNote() : null,
                'created_at' => Carbon::now()->subDays(rand(1, 365)),
                'updated_at' => Carbon::now()->subDays(rand(0, 30)),
            ];
        }

        // Insert additional tools in chunks
        foreach (array_chunk($additionalTools, 10) as $chunk) {
            Tool::insert($chunk);
        }
    }

    /**
     * Get random tool type.
     */
    private function getRandomToolType(): string
    {
        $types = [
            'Torque Wrench', 'Multimeter', 'Oscilloscope', 'Pressure Gauge',
            'Temperature Calibrator', 'ADAS Target', 'Laser Tool', 'Calibration Fixture',
            'Power Supply', 'Signal Generator', 'Frequency Counter', 'Thermometer',
            'Hygrometer', 'Micrometer', 'Caliper', 'Height Gauge'
        ];
        
        return $types[array_rand($types)];
    }

    /**
     * Get random status.
     */
    private function getRandomStatus(): string
    {
        $statuses = ['active', 'active', 'active', 'maintenance', 'inactive', 'retired', 'damaged'];
        $weights = [60, 60, 60, 15, 5, 3, 2]; // Weighted distribution
        
        $random = rand(1, 100);
        $cumulative = 0;
        
        foreach ($statuses as $index => $status) {
            $cumulative += $weights[$index];
            if ($random <= $cumulative) {
                return $status;
            }
        }
        
        return 'active';
    }

    /**
     * Get calibration frequency based on tool type.
     */
    private function getCalibrationFrequency(string $type): int
    {
        $frequencies = [
            'Torque Wrench' => 180,
            'Multimeter' => 365,
            'Oscilloscope' => 365,
            'Pressure Gauge' => 90,
            'Temperature Calibrator' => 180,
            'ADAS Target' => 365,
            'Laser Tool' => 180,
            'Calibration Fixture' => 365,
            'Power Supply' => 365,
            'Signal Generator' => 365,
            'Frequency Counter' => 365,
            'Thermometer' => 180,
            'Hygrometer' => 180,
            'Micrometer' => 365,
            'Caliper' => 365,
            'Height Gauge' => 365,
        ];
        
        return $frequencies[$type] ?? 365;
    }

    /**
     * Get unit for tool type.
     */
    private function getUnitForType(string $type): ?string
    {
        $units = [
            'Torque Wrench' => 'ft-lb',
            'Multimeter' => 'V',
            'Oscilloscope' => 'MHz',
            'Pressure Gauge' => 'psi',
            'Temperature Calibrator' => '°C',
            'ADAS Target' => null,
            'Laser Tool' => 'm',
            'Calibration Fixture' => 'mm',
            'Power Supply' => 'V',
            'Signal Generator' => 'Hz',
            'Frequency Counter' => 'Hz',
            'Thermometer' => '°C',
            'Hygrometer' => '%RH',
            'Micrometer' => 'mm',
            'Caliper' => 'mm',
            'Height Gauge' => 'mm',
        ];
        
        return $units[$type] ?? null;
    }

    /**
     * Generate random calibration date.
     */
    private function generateRandomCalibrationDate()
    {
        if (rand(0, 10) > 8) { // 20% chance of null
            return null;
        }
        
        return Carbon::now()->subDays(rand(0, 400));
    }

    /**
     * Generate random tool name.
     */
    private function generateRandomToolName(string $type): string
    {
        $adjectives = ['Digital', 'Precision', 'Professional', 'Industrial', 'Standard', 'Deluxe', 'Pro', 'Elite', 'Master', 'Basic'];
        $specs = ['with Display', 'Series 2000', 'Plus', 'X', 'Pro Max', 'Advanced', 'II', '3.0', 'XL', 'HVAC'];
        
        return $adjectives[array_rand($adjectives)] . ' ' . $type . ' ' . $specs[array_rand($specs)];
    }

    /**
     * Generate random manufacturer.
     */
    private function generateRandomManufacturer(): string
    {
        $manufacturers = [
            'Snap-on', 'Matco', 'Mac Tools', 'Fluke', 'Tektronix', 'Keysight',
            'Bosch', 'Hunter', 'OTC', 'SPX', 'Robinair', 'RIDGID', 'Milwaukee',
            'DeWalt', 'Makita', 'Hilti', 'Leica', 'Topcon', 'Sokkia', 'Mitutoyo',
            'Starrett', 'Brown & Sharpe', 'Ashcroft', 'Wika', 'Omega', 'Flir'
        ];
        
        return $manufacturers[array_rand($manufacturers)];
    }

    /**
     * Generate random model number.
     */
    private function generateRandomModel(): string
    {
        $prefixes = ['PRO', 'DIG', 'ACC', 'PREC', 'MAS', 'CAL', 'TEST', 'CHECK', 'VAL', 'REF'];
        $numbers = rand(100, 9999);
        $suffixes = ['A', 'B', 'C', 'D', 'X', 'XL', 'HVAC', 'ADAS', 'AUTO', 'PRO'];
        
        return $prefixes[array_rand($prefixes)] . $numbers . $suffixes[array_rand($suffixes)];
    }

    /**
     * Generate random serial number.
     */
    private function generateRandomSerialNumber(): string
    {
        $letters = chr(rand(65, 90)) . chr(rand(65, 90));
        $numbers = rand(10000, 99999);
        $suffix = rand(1, 999);
        
        return $letters . $numbers . '-' . str_pad($suffix, 3, '0', STR_PAD_LEFT);
    }

    /**
     * Generate random range min.
     */
    private function generateRandomRangeMin(string $type): ?float
    {
        if (in_array($type, ['ADAS Target', 'Calibration Fixture'])) {
            return null;
        }
        
        $ranges = [
            'Torque Wrench' => [0, 5, 10, 20],
            'Multimeter' => [0, 0.001, 0.01, 0.1],
            'Oscilloscope' => [0, 0.001, 0.01],
            'Pressure Gauge' => [0, 1, 5, 10],
            'Temperature Calibrator' => [-50, -25, -10, 0],
            'Laser Tool' => [0, 0.01, 0.05, 0.1],
        ];
        
        $options = $ranges[$type] ?? [0];
        return $options[array_rand($options)];
    }

    /**
     * Generate random range max.
     */
    private function generateRandomRangeMax(string $type): ?float
    {
        if (in_array($type, ['ADAS Target', 'Calibration Fixture'])) {
            return null;
        }
        
        $ranges = [
            'Torque Wrench' => [100, 150, 200, 250, 300, 500],
            'Multimeter' => [10, 20, 100, 200, 600, 1000],
            'Oscilloscope' => [50, 100, 200, 350, 500],
            'Pressure Gauge' => [30, 50, 100, 200, 500, 1000],
            'Temperature Calibrator' => [50, 100, 155, 200, 300],
            'Laser Tool' => [30, 50, 70, 100, 150, 200],
        ];
        
        $options = $ranges[$type] ?? [100];
        return $options[array_rand($options)];
    }

    /**
     * Generate random accuracy.
     */
    private function generateRandomAccuracy(string $type): ?string
    {
        if (in_array($type, ['ADAS Target', 'Calibration Fixture'])) {
            $accuracies = ['±0.1mm', '±0.25mm', '±0.5mm', '±1mm', '±2mm'];
            return $accuracies[array_rand($accuracies)];
        }
        
        $accuracies = ['±0.01%', '±0.05%', '±0.1%', '±0.25%', '±0.5%', '±1%', '±2%', '±5%'];
        
        return $accuracies[array_rand($accuracies)];
    }

    /**
     * Generate random location.
     */
    private function generateRandomLocation(): string
    {
        $areas = ['Tool Bay', 'Service Bay', 'Diagnostic Station', 'ADAS Bay', 'Electrical Bench', 
                 'Hydraulic Area', 'Temperature Lab', 'Tool Room', 'Storage', 'Repair Queue'];
        $numbers = ['A', 'B', 'C', 'D', '1', '2', '3', '4', '5', '6'];
        
        return $areas[array_rand($areas)] . ' ' . $numbers[array_rand($numbers)];
    }

    /**
     * Generate random note.
     */
    private function generateRandomNote(): string
    {
        $notes = [
            'Handle with care - precision instrument',
            'Store in protective case when not in use',
            'Temperature sensitive - allow to stabilize before use',
            'Requires annual certification',
            'Battery replacement due soon',
            'Calibration certificate available in QA folder',
            'Secondary tool - backup only',
            'New acquisition - in service',
            'Rental tool - track usage',
            'Do not use for critical measurements without verification',
            'Part of ADAS calibration kit',
            'Includes NIST traceable certificate',
            'Under warranty until next year',
            'Scheduled for preventive maintenance',
            'Keep away from magnetic fields',
        ];
        
        return $notes[array_rand($notes)];
    }
}