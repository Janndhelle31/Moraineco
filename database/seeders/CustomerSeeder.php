<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Customer;
use Carbon\Carbon;

class CustomerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific customers
        $customers = [
            [
                'name' => 'John Smith',
                'email' => 'john.smith@email.com',
                'phone' => '(555) 123-4567',
                'company' => 'Smith Automotive',
                'address' => '123 Main Street',
                'city' => 'Los Angeles',
                'state' => 'CA',
                'postal_code' => '90001',
                'country' => 'USA',
                'notes' => 'Preferred customer, owns multiple vehicles',
                'created_at' => Carbon::now()->subDays(30),
                'updated_at' => Carbon::now()->subDays(5),
            ],
            [
                'name' => 'Sarah Johnson',
                'email' => 'sarah.j@autobody.com',
                'phone' => '(555) 234-5678',
                'company' => 'Johnson Auto Body',
                'address' => '456 Oak Avenue',
                'city' => 'San Francisco',
                'state' => 'CA',
                'postal_code' => '94105',
                'country' => 'USA',
                'notes' => 'Commercial account - monthly calibration services',
                'created_at' => Carbon::now()->subDays(60),
                'updated_at' => Carbon::now()->subDays(2),
            ],
            [
                'name' => 'Michael Chen',
                'email' => 'mchen@precisionauto.com',
                'phone' => '(555) 345-6789',
                'company' => 'Precision Auto Care',
                'address' => '789 Pine Road',
                'city' => 'Seattle',
                'state' => 'WA',
                'postal_code' => '98101',
                'country' => 'USA',
                'notes' => 'New customer, referred by Toyota dealership',
                'created_at' => Carbon::now()->subDays(7),
                'updated_at' => Carbon::now()->subDays(1),
            ],
            [
                'name' => 'Emily Rodriguez',
                'email' => 'emily.r@elite-motors.com',
                'phone' => '(555) 456-7890',
                'company' => 'Elite Motors',
                'address' => '321 Cedar Lane',
                'city' => 'Miami',
                'state' => 'FL',
                'postal_code' => '33101',
                'country' => 'USA',
                'notes' => 'Luxury vehicle specialist',
                'created_at' => Carbon::now()->subDays(45),
                'updated_at' => Carbon::now()->subDays(10),
            ],
            [
                'name' => 'David Williams',
                'email' => 'dwilliams@fleetmaster.com',
                'phone' => '(555) 567-8901',
                'company' => 'FleetMaster Solutions',
                'address' => '654 Maple Drive',
                'city' => 'Chicago',
                'state' => 'IL',
                'postal_code' => '60601',
                'country' => 'USA',
                'notes' => 'Fleet account - 25+ vehicles',
                'created_at' => Carbon::now()->subDays(90),
                'updated_at' => Carbon::now()->subDays(15),
            ],
            [
                'name' => 'Lisa Thompson',
                'email' => 'lisa.t@advancedauto.com',
                'phone' => '(555) 678-9012',
                'company' => 'Advanced Auto Repair',
                'address' => '987 Birch Street',
                'city' => 'Boston',
                'state' => 'MA',
                'postal_code' => '02108',
                'country' => 'USA',
                'notes' => 'Partner shop - referral program',
                'created_at' => Carbon::now()->subDays(120),
                'updated_at' => Carbon::now()->subDays(20),
            ],
            [
                'name' => 'Robert Garcia',
                'email' => 'rgarcia@cityfleet.org',
                'phone' => '(555) 789-0123',
                'company' => 'City Fleet Services',
                'address' => '147 Elm Boulevard',
                'city' => 'Phoenix',
                'state' => 'AZ',
                'postal_code' => '85001',
                'country' => 'USA',
                'notes' => 'Municipal fleet account',
                'created_at' => Carbon::now()->subDays(150),
                'updated_at' => Carbon::now()->subDays(25),
            ],
        ];

        // Insert the customers
        foreach ($customers as $customer) {
            Customer::create($customer);
        }

        // Create additional random customers without using factory
        $additionalCustomers = [];
        for ($i = 0; $i < 25; $i++) {
            $additionalCustomers[] = [
                'name' => $this->generateRandomName(),
                'email' => $this->generateRandomEmail(),
                'phone' => $this->generateRandomPhone(),
                'company' => $this->generateRandomCompany(),
                'address' => $this->generateRandomAddress(),
                'city' => $this->generateRandomCity(),
                'state' => $this->generateRandomState(),
                'postal_code' => $this->generateRandomPostalCode(),
                'country' => 'USA',
                'notes' => rand(0, 1) ? $this->generateRandomNote() : null,
                'created_at' => Carbon::now()->subDays(rand(1, 365)),
                'updated_at' => Carbon::now()->subDays(rand(0, 30)),
            ];
        }

        // Insert additional customers in chunks to avoid memory issues
        foreach (array_chunk($additionalCustomers, 10) as $chunk) {
            Customer::insert($chunk);
        }
    }

    /**
     * Generate a random name.
     */
    private function generateRandomName(): string
    {
        $firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Susan', 'Richard', 'Jessica', 'Joseph', 'Sarah', 'Thomas', 'Karen', 'Charles', 'Nancy'];
        $lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
        
        return $firstNames[array_rand($firstNames)] . ' ' . $lastNames[array_rand($lastNames)];
    }

    /**
     * Generate a random email.
     */
    private function generateRandomEmail(): string
    {
        $domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'company.com', 'business.net', 'email.org'];
        $name = strtolower(str_replace(' ', '.', $this->generateRandomName()));
        
        return $name . rand(1, 999) . '@' . $domains[array_rand($domains)];
    }

    /**
     * Generate a random phone number.
     */
    private function generateRandomPhone(): string
    {
        $areaCode = rand(200, 999);
        $prefix = rand(200, 999);
        $lineNumber = rand(1000, 9999);
        
        return '(' . $areaCode . ') ' . $prefix . '-' . $lineNumber;
    }

    /**
     * Generate a random company name.
     */
    private function generateRandomCompany(): string
    {
        $prefixes = ['Auto', 'Precision', 'Advanced', 'Elite', 'City', 'National', 'American', 'First', 'Best', 'Pro'];
        $suffixes = ['Motors', 'Auto Body', 'Repair', 'Services', 'Solutions', 'Automotive', 'Garage', 'Works', 'Center', 'Specialists'];
        
        return $prefixes[array_rand($prefixes)] . ' ' . $suffixes[array_rand($suffixes)];
    }

    /**
     * Generate a random street address.
     */
    private function generateRandomAddress(): string
    {
        $streetNumber = rand(1, 9999);
        $streetNames = ['Main', 'Oak', 'Pine', 'Maple', 'Cedar', 'Elm', 'Washington', 'Park', 'Lake', 'Hill', 'River', 'View', 'Valley', 'Ridge', 'Spring'];
        $streetTypes = ['St', 'Ave', 'Blvd', 'Rd', 'Ln', 'Dr', 'Way', 'Ct', 'Pl', 'Circle'];
        
        return $streetNumber . ' ' . $streetNames[array_rand($streetNames)] . ' ' . $streetTypes[array_rand($streetTypes)];
    }

    /**
     * Generate a random city.
     */
    private function generateRandomCity(): string
    {
        $cities = ['Springfield', 'Riverside', 'Fairview', 'Madison', 'Franklin', 'Washington', 'Clinton', 'Oakland', 'Georgetown', 'Salem', 'Greenville', 'Bristol', 'Manchester', 'Ashland', 'Burlington'];
        
        return $cities[array_rand($cities)];
    }

    /**
     * Generate a random state.
     */
    private function generateRandomState(): string
    {
        $states = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'];
        
        return $states[array_rand($states)];
    }

    /**
     * Generate a random postal code.
     */
    private function generateRandomPostalCode(): string
    {
        return sprintf('%05d', rand(1001, 99999));
    }

    /**
     * Generate a random note.
     */
    private function generateRandomNote(): string
    {
        $notes = [
            'Prefers email communication',
            'Calls before scheduling',
            'VIP customer - priority service',
            'Requires invoice by email',
            'Military discount applies',
            'Senior discount eligible',
            'Part of loyalty program',
            'Referred by existing customer',
            'New customer - first visit',
            'Business account - net 30 terms',
            'Prefers morning appointments',
            'Allergic to dogs - keep waiting area clear',
            'Monthly maintenance customer',
            'Fleet account - multiple vehicles',
            'Weekend appointments only',
        ];
        
        return $notes[array_rand($notes)];
    }
}