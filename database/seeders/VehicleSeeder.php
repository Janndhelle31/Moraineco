<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Vehicle;
use App\Models\Customer;
use Carbon\Carbon;

class VehicleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all customer IDs to assign vehicles to customers
        $customerIds = Customer::pluck('id')->toArray();
        
        if (empty($customerIds)) {
            $this->command->warn('No customers found. Please run CustomerSeeder first.');
            return;
        }

        // Create specific vehicles for known customers
        $vehicles = [
            // Vehicles for John Smith (assuming ID 1)
            [
                'customer_id' => $customerIds[0] ?? 1,
                'make' => 'Toyota',
                'model' => 'Camry',
                'year' => 2022,
                'license_plate' => 'ABC-1234',
                'vin' => '1HGCM82633A123456',
                'engine_type' => '2.5L I4',
                'transmission' => 'Automatic',
                'notes' => 'Company vehicle - regular maintenance',
                'created_at' => Carbon::now()->subMonths(6),
                'updated_at' => Carbon::now()->subDays(5),
            ],
            [
                'customer_id' => $customerIds[0] ?? 1,
                'make' => 'Honda',
                'model' => 'CR-V',
                'year' => 2023,
                'license_plate' => 'XYZ-5678',
                'vin' => '2HGFG3B53GH123456',
                'engine_type' => '1.5L Turbo',
                'transmission' => 'CVT',
                'notes' => 'Personal vehicle - wife drives',
                'created_at' => Carbon::now()->subMonths(4),
                'updated_at' => Carbon::now()->subDays(10),
            ],

            // Vehicles for Sarah Johnson (assuming ID 2)
            [
                'customer_id' => $customerIds[1] ?? 2,
                'make' => 'Ford',
                'model' => 'F-150',
                'year' => 2021,
                'license_plate' => 'COMM-001',
                'vin' => '1FTFW1E53MFA12345',
                'engine_type' => '3.5L EcoBoost',
                'transmission' => '10-Speed Automatic',
                'notes' => 'Shop truck - used for parts delivery',
                'created_at' => Carbon::now()->subMonths(8),
                'updated_at' => Carbon::now()->subDays(15),
            ],
            [
                'customer_id' => $customerIds[1] ?? 2,
                'make' => 'Chevrolet',
                'model' => 'Silverado',
                'year' => 2022,
                'license_plate' => 'COMM-002',
                'vin' => '3GCUKREC9NG123456',
                'engine_type' => '5.3L V8',
                'transmission' => 'Automatic',
                'notes' => 'Tow truck',
                'created_at' => Carbon::now()->subMonths(7),
                'updated_at' => Carbon::now()->subDays(20),
            ],

            // Vehicles for Michael Chen (assuming ID 3)
            [
                'customer_id' => $customerIds[2] ?? 3,
                'make' => 'Tesla',
                'model' => 'Model 3',
                'year' => 2023,
                'license_plate' => 'EV-7890',
                'vin' => '5YJ3E1EA1PF123456',
                'engine_type' => 'Electric Dual Motor',
                'transmission' => 'Single Speed',
                'notes' => 'ADAS calibration required frequently',
                'created_at' => Carbon::now()->subMonths(3),
                'updated_at' => Carbon::now()->subDays(2),
            ],

            // Vehicles for Emily Rodriguez (assuming ID 4)
            [
                'customer_id' => $customerIds[3] ?? 4,
                'make' => 'BMW',
                'model' => 'X5',
                'year' => 2023,
                'license_plate' => 'LUX-001',
                'vin' => '5UXCR6C53P9M12345',
                'engine_type' => '3.0L I6 Turbo',
                'transmission' => '8-Speed Automatic',
                'notes' => 'Luxury package - special care',
                'created_at' => Carbon::now()->subMonths(5),
                'updated_at' => Carbon::now()->subDays(7),
            ],
            [
                'customer_id' => $customerIds[3] ?? 4,
                'make' => 'Mercedes-Benz',
                'model' => 'S-Class',
                'year' => 2022,
                'license_plate' => 'LUX-002',
                'vin' => 'W1K6G8CBXNA123456',
                'engine_type' => '4.0L V8 Biturbo',
                'transmission' => '9-Speed Automatic',
                'notes' => 'High-end ADAS systems',
                'created_at' => Carbon::now()->subMonths(9),
                'updated_at' => Carbon::now()->subDays(12),
            ],

            // Vehicles for David Williams (assuming ID 5) - Fleet vehicles
            [
                'customer_id' => $customerIds[4] ?? 5,
                'make' => 'Ford',
                'model' => 'Transit',
                'year' => 2022,
                'license_plate' => 'FLT-001',
                'vin' => '1FTYR1ZM5NKA12345',
                'engine_type' => '3.5L V6',
                'transmission' => 'Automatic',
                'notes' => 'Fleet vehicle #101',
                'created_at' => Carbon::now()->subMonths(10),
                'updated_at' => Carbon::now()->subDays(25),
            ],
            [
                'customer_id' => $customerIds[4] ?? 5,
                'make' => 'Chevrolet',
                'model' => 'Express',
                'year' => 2021,
                'license_plate' => 'FLT-002',
                'vin' => '1GCWGFBA5J1123456',
                'engine_type' => '6.0L V8',
                'transmission' => 'Automatic',
                'notes' => 'Fleet vehicle #102',
                'created_at' => Carbon::now()->subMonths(11),
                'updated_at' => Carbon::now()->subDays(18),
            ],
            [
                'customer_id' => $customerIds[4] ?? 5,
                'make' => 'Ram',
                'model' => 'ProMaster',
                'year' => 2023,
                'license_plate' => 'FLT-003',
                'vin' => '3C6TRVAG9PE123456',
                'engine_type' => '3.6L V6',
                'transmission' => 'Automatic',
                'notes' => 'Fleet vehicle #103',
                'created_at' => Carbon::now()->subMonths(2),
                'updated_at' => Carbon::now()->subDays(3),
            ],

            // Vehicles for Lisa Thompson (assuming ID 6)
            [
                'customer_id' => $customerIds[5] ?? 6,
                'make' => 'Subaru',
                'model' => 'Outback',
                'year' => 2022,
                'license_plate' => 'OUT-123',
                'vin' => '4S4BTANC2N3123456',
                'engine_type' => '2.5L H4',
                'transmission' => 'CVT',
                'notes' => 'Customer demo vehicle',
                'created_at' => Carbon::now()->subMonths(4),
                'updated_at' => Carbon::now()->subDays(8),
            ],

            // Vehicles for Robert Garcia (assuming ID 7) - Municipal fleet
            [
                'customer_id' => $customerIds[6] ?? 7,
                'make' => 'Ford',
                'model' => 'F-250',
                'year' => 2022,
                'license_plate' => 'GOV-001',
                'vin' => '1FT7W2BT1NE12345',
                'engine_type' => '6.2L V8',
                'transmission' => 'Automatic',
                'notes' => 'City maintenance truck',
                'created_at' => Carbon::now()->subMonths(12),
                'updated_at' => Carbon::now()->subDays(30),
            ],
            [
                'customer_id' => $customerIds[6] ?? 7,
                'make' => 'Chevrolet',
                'model' => 'Tahoe',
                'year' => 2023,
                'license_plate' => 'GOV-002',
                'vin' => '1GNSKCKC6PR123456',
                'engine_type' => '5.3L V8',
                'transmission' => 'Automatic',
                'notes' => 'Police fleet vehicle',
                'created_at' => Carbon::now()->subMonths(6),
                'updated_at' => Carbon::now()->subDays(14),
            ],
        ];

        // Insert the specific vehicles
        foreach ($vehicles as $vehicle) {
            Vehicle::create($vehicle);
        }

        // Create additional random vehicles
        $additionalVehicles = [];
        for ($i = 0; $i < 30; $i++) {
            $customerId = $customerIds[array_rand($customerIds)];
            $make = $this->getRandomMake();
            $model = $this->getRandomModel($make);
            $year = rand(2018, 2024);
            
            $additionalVehicles[] = [
                'customer_id' => $customerId,
                'make' => $make,
                'model' => $model,
                'year' => $year,
                'license_plate' => $this->generateRandomLicensePlate(),
                'vin' => $this->generateRandomVIN(),
                'engine_type' => $this->getRandomEngineType($make, $model),
                'transmission' => $this->getRandomTransmission(),
                'notes' => rand(0, 3) ? $this->getRandomNote() : null,
                'created_at' => Carbon::now()->subDays(rand(1, 365)),
                'updated_at' => Carbon::now()->subDays(rand(0, 30)),
            ];
        }

        // Insert additional vehicles in chunks
        foreach (array_chunk($additionalVehicles, 10) as $chunk) {
            Vehicle::insert($chunk);
        }

        $this->command->info('Vehicles seeded successfully!');
    }

    /**
     * Get random vehicle make.
     */
    private function getRandomMake(): string
    {
        $makes = [
            'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'BMW', 'Mercedes-Benz',
            'Audi', 'Volkswagen', 'Subaru', 'Mazda', 'Hyundai', 'Kia', 'Lexus',
            'Acura', 'Infiniti', 'Porsche', 'Jaguar', 'Land Rover', 'Volvo',
            'Tesla', 'Ram', 'GMC', 'Buick', 'Cadillac', 'Chrysler', 'Dodge',
            'Jeep', 'Mitsubishi', 'Mini', 'Fiat', 'Maserati', 'Bentley'
        ];
        
        return $makes[array_rand($makes)];
    }

    /**
     * Get random model based on make.
     */
    private function getRandomModel(string $make): string
    {
        $models = [
            'Toyota' => ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Tacoma', 'Tundra', 'Sienna', 'Prius'],
            'Honda' => ['Civic', 'Accord', 'CR-V', 'Pilot', 'Odyssey', 'HR-V', 'Ridgeline'],
            'Ford' => ['F-150', 'Escape', 'Explorer', 'Mustang', 'Edge', 'Ranger', 'Bronco', 'Expedition'],
            'Chevrolet' => ['Silverado', 'Equinox', 'Tahoe', 'Suburban', 'Malibu', 'Traverse', 'Colorado'],
            'BMW' => ['3 Series', '5 Series', 'X3', 'X5', 'X7', 'M4', 'i4', 'iX'],
            'Mercedes-Benz' => ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'GLS', 'EQS'],
            'Tesla' => ['Model 3', 'Model Y', 'Model S', 'Model X', 'Cybertruck'],
            'Jeep' => ['Wrangler', 'Grand Cherokee', 'Cherokee', 'Compass', 'Renegade', 'Gladiator'],
        ];

        $makeModels = $models[$make] ?? ['Unknown', 'Standard', 'Premium', 'Base', 'Sport', 'Limited'];
        
        return $makeModels[array_rand($makeModels)];
    }

    /**
     * Generate random license plate.
     */
    private function generateRandomLicensePlate(): string
    {
        $format = rand(0, 2);
        
        switch ($format) {
            case 0: // ABC-1234
                $letters = chr(rand(65, 90)) . chr(rand(65, 90)) . chr(rand(65, 90));
                $numbers = rand(1000, 9999);
                return $letters . '-' . $numbers;
            
            case 1: // 123-ABC
                $numbers = rand(100, 999);
                $letters = chr(rand(65, 90)) . chr(rand(65, 90)) . chr(rand(65, 90));
                return $numbers . '-' . $letters;
            
            case 2: // ABC-123
                $letters = chr(rand(65, 90)) . chr(rand(65, 90)) . chr(rand(65, 90));
                $numbers = rand(100, 999);
                return $letters . '-' . $numbers;
        }
        
        return 'ABC-123';
    }

    /**
     * Generate random VIN.
     */
    private function generateRandomVIN(): string
    {
        $wmi = rand(1, 9) . chr(rand(65, 90)) . chr(rand(65, 90)); // World Manufacturer Identifier
        $vds = strtoupper(substr(md5(rand()), 0, 5)); // Vehicle Descriptor Section
        $vis = rand(100000, 999999); // Vehicle Identifier Section
        
        return $wmi . $vds . $vis;
    }

    /**
     * Get random engine type.
     */
    private function getRandomEngineType(string $make, string $model): string
    {
        $engines = [
            '1.5L I4', '2.0L I4', '2.5L I4', '3.0L V6', '3.5L V6', '5.0L V8',
            '2.0L Turbo', '2.5L Turbo', '3.0L Turbo', '4.0L V8', '6.2L V8',
            'Electric Motor', 'Hybrid', 'Diesel 2.0L', 'Diesel 3.0L', '1.8L I4'
        ];
        
        // Specific for electric vehicles
        if ($make === 'Tesla') {
            return 'Electric Dual Motor';
        }
        
        return $engines[array_rand($engines)];
    }

    /**
     * Get random transmission type.
     */
    private function getRandomTransmission(): string
    {
        $transmissions = [
            'Automatic', 'CVT', 'Manual', 'Dual-Clutch', '8-Speed Automatic',
            '10-Speed Automatic', '6-Speed Manual', 'Single Speed', '9-Speed Automatic'
        ];
        
        return $transmissions[array_rand($transmissions)];
    }

    /**
     * Get random note.
     */
    private function getRandomNote(): string
    {
        $notes = [
            'Regular maintenance customer',
            'ADAS calibration required',
            'Recent accident repair',
            'Fleet vehicle - regular service',
            'Customer prefers morning appointments',
            'Vehicle has aftermarket modifications',
            'Requires special tools for service',
            'Warranty work',
            'Insurance claim vehicle',
            'Rental vehicle',
            'Company car',
            'Lease vehicle',
            'Customer provided parts',
            'Emergency repair needed',
            'Scheduled preventive maintenance',
            'Check engine light on',
        ];
        
        return $notes[array_rand($notes)];
    }
}