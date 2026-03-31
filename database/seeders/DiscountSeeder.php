<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Discount;
use App\Models\Tool;
use App\Models\Customer;
use Carbon\Carbon;
use Illuminate\Support\Str;

class DiscountSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing discounts to avoid duplicate entries
        Discount::truncate();

        // Get some models for specific discounts
        $tools = Tool::all();
        $customers = Customer::all();

        $discounts = [
            // Welcome/New Customer Discounts
            [
                'name' => 'Welcome Discount',
                'code' => 'WELCOME10',
                'type' => 'percentage',
                'value' => 10.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => null,
                'max_discount' => 50.00,
                'valid_from' => Carbon::now()->subDays(30),
                'valid_until' => Carbon::now()->addMonths(11),
                'usage_limit' => 1,
                'used_count' => rand(15, 30),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(1),
                'updated_at' => Carbon::now(),
            ],

            // First Calibration Discount
            [
                'name' => 'First Calibration Special',
                'code' => 'FIRSTCAL20',
                'type' => 'percentage',
                'value' => 20.00,
                'applies_to' => 'service',
                'applies_to_id' => null,
                'min_purchase' => null,
                'max_discount' => 100.00,
                'valid_from' => Carbon::now()->subMonths(2),
                'valid_until' => Carbon::now()->addMonths(10),
                'usage_limit' => 1,
                'used_count' => rand(20, 40),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(2),
                'updated_at' => Carbon::now(),
            ],

            // Seasonal/Holiday Discounts
            [
                'name' => 'Summer Sale',
                'code' => 'SUMMER25',
                'type' => 'percentage',
                'value' => 25.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => 200.00,
                'max_discount' => 150.00,
                'valid_from' => Carbon::now()->subDays(15),
                'valid_until' => Carbon::now()->addDays(45),
                'usage_limit' => 100,
                'used_count' => rand(30, 60),
                'is_active' => true,
                'created_at' => Carbon::now()->subDays(15),
                'updated_at' => Carbon::now(),
            ],

            // Winter/Holiday Discount
            [
                'name' => 'Holiday Special',
                'code' => 'HOLIDAY15',
                'type' => 'percentage',
                'value' => 15.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => 150.00,
                'max_discount' => 75.00,
                'valid_from' => Carbon::now()->subDays(5),
                'valid_until' => Carbon::now()->addDays(55),
                'usage_limit' => 200,
                'used_count' => rand(20, 40),
                'is_active' => true,
                'created_at' => Carbon::now()->subDays(5),
                'updated_at' => Carbon::now(),
            ],

            // Fixed Amount Discounts
            [
                'name' => '$50 Off Any Calibration',
                'code' => 'SAVE50',
                'type' => 'fixed',
                'value' => 50.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => 200.00,
                'max_discount' => null,
                'valid_from' => Carbon::now()->subDays(20),
                'valid_until' => Carbon::now()->addDays(40),
                'usage_limit' => 50,
                'used_count' => rand(15, 25),
                'is_active' => true,
                'created_at' => Carbon::now()->subDays(20),
                'updated_at' => Carbon::now(),
            ],

            [
                'name' => '$25 Off Express Service',
                'code' => 'EXPRESS25',
                'type' => 'fixed',
                'value' => 25.00,
                'applies_to' => 'service',
                'applies_to_id' => null,
                'min_purchase' => 100.00,
                'max_discount' => null,
                'valid_from' => Carbon::now()->subMonths(1),
                'valid_until' => Carbon::now()->addMonths(2),
                'usage_limit' => 75,
                'used_count' => rand(30, 50),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(1),
                'updated_at' => Carbon::now(),
            ],

            // Customer-specific discounts
            [
                'name' => 'VIP Customer Discount',
                'code' => 'VIP20',
                'type' => 'percentage',
                'value' => 20.00,
                'applies_to' => 'customer',
                'applies_to_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'min_purchase' => null,
                'max_discount' => 200.00,
                'valid_from' => Carbon::now()->subMonths(3),
                'valid_until' => Carbon::now()->addMonths(9),
                'usage_limit' => null,
                'used_count' => rand(5, 15),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(3),
                'updated_at' => Carbon::now(),
            ],

            // Fleet/Commercial Discount
            [
                'name' => 'Fleet Discount',
                'code' => 'FLEET10',
                'type' => 'percentage',
                'value' => 10.00,
                'applies_to' => 'fleet',
                'applies_to_id' => null,
                'min_purchase' => 500.00,
                'max_discount' => 500.00,
                'valid_from' => Carbon::now()->subMonths(6),
                'valid_until' => Carbon::now()->addMonths(6),
                'usage_limit' => null,
                'used_count' => rand(40, 80),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(6),
                'updated_at' => Carbon::now(),
            ],

            // Expired Discount
            [
                'name' => 'New Year Special',
                'code' => 'NEWYEAR20',
                'type' => 'percentage',
                'value' => 20.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => 100.00,
                'max_discount' => 100.00,
                'valid_from' => Carbon::now()->subMonths(4),
                'valid_until' => Carbon::now()->subDays(15),
                'usage_limit' => 100,
                'used_count' => 100,
                'is_active' => false,
                'created_at' => Carbon::now()->subMonths(4),
                'updated_at' => Carbon::now()->subDays(15),
            ],

            // Future Discount
            [
                'name' => 'Black Friday Deal',
                'code' => 'BLACKFRIDAY30',
                'type' => 'percentage',
                'value' => 30.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => 300.00,
                'max_discount' => 200.00,
                'valid_from' => Carbon::now()->addDays(30),
                'valid_until' => Carbon::now()->addDays(60),
                'usage_limit' => 150,
                'used_count' => 0,
                'is_active' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],

            // Referral Discount
            [
                'name' => 'Refer a Friend',
                'code' => 'REFER25',
                'type' => 'percentage',
                'value' => 25.00,
                'applies_to' => 'referral',
                'applies_to_id' => null,
                'min_purchase' => null,
                'max_discount' => 125.00,
                'valid_from' => Carbon::now()->subMonths(2),
                'valid_until' => Carbon::now()->addMonths(10),
                'usage_limit' => null,
                'used_count' => rand(10, 20),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(2),
                'updated_at' => Carbon::now(),
            ],

            // Tool-specific discount
            [
                'name' => 'Tool Calibration Special',
                'code' => 'TOOLCARE15',
                'type' => 'percentage',
                'value' => 15.00,
                'applies_to' => 'tool',
                'applies_to_id' => $tools->isNotEmpty() ? $tools->random()->id : null,
                'min_purchase' => null,
                'max_discount' => 75.00,
                'valid_from' => Carbon::now()->subDays(10),
                'valid_until' => Carbon::now()->addDays(50),
                'usage_limit' => 30,
                'used_count' => rand(5, 15),
                'is_active' => true,
                'created_at' => Carbon::now()->subDays(10),
                'updated_at' => Carbon::now(),
            ],

            // Bundle Discount
            [
                'name' => 'Multi-Tool Bundle',
                'code' => 'BUNDLE20',
                'type' => 'percentage',
                'value' => 20.00,
                'applies_to' => 'bundle',
                'applies_to_id' => null,
                'min_purchase' => 400.00,
                'max_discount' => 300.00,
                'valid_from' => Carbon::now()->subMonths(1),
                'valid_until' => Carbon::now()->addMonths(2),
                'usage_limit' => 25,
                'used_count' => rand(5, 10),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(1),
                'updated_at' => Carbon::now(),
            ],

            // Limited Time Flash Sale
            [
                'name' => 'Flash Sale - 24 Hours',
                'code' => 'FLASH40',
                'type' => 'percentage',
                'value' => 40.00,
                'applies_to' => 'all',
                'applies_to_id' => null,
                'min_purchase' => 150.00,
                'max_discount' => 150.00,
                'valid_from' => Carbon::now(),
                'valid_until' => Carbon::now()->addDay(),
                'usage_limit' => 50,
                'used_count' => rand(5, 15),
                'is_active' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],

            // Military/Veteran Discount
            [
                'name' => 'Military Appreciation',
                'code' => 'MILITARY15',
                'type' => 'percentage',
                'value' => 15.00,
                'applies_to' => 'military',
                'applies_to_id' => null,
                'min_purchase' => null,
                'max_discount' => null,
                'valid_from' => Carbon::now()->subMonths(12),
                'valid_until' => Carbon::now()->addMonths(12),
                'usage_limit' => null,
                'used_count' => rand(10, 25),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(12),
                'updated_at' => Carbon::now(),
            ],

            // Senior Discount
            [
                'name' => 'Senior Citizen Discount',
                'code' => 'SENIOR10',
                'type' => 'percentage',
                'value' => 10.00,
                'applies_to' => 'senior',
                'applies_to_id' => null,
                'min_purchase' => null,
                'max_discount' => 50.00,
                'valid_from' => Carbon::now()->subMonths(6),
                'valid_until' => null,
                'usage_limit' => null,
                'used_count' => rand(15, 30),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(6),
                'updated_at' => Carbon::now(),
            ],

            // Newsletter Signup Discount
            [
                'name' => 'Newsletter Signup',
                'code' => 'NEWS5',
                'type' => 'fixed',
                'value' => 5.00,
                'applies_to' => 'newsletter',
                'applies_to_id' => null,
                'min_purchase' => 50.00,
                'max_discount' => null,
                'valid_from' => Carbon::now()->subMonths(3),
                'valid_until' => Carbon::now()->addMonths(9),
                'usage_limit' => 1,
                'used_count' => rand(30, 60),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(3),
                'updated_at' => Carbon::now(),
            ],

            // Volume Discount
            [
                'name' => 'Volume Purchase Discount',
                'code' => 'VOLUME500',
                'type' => 'fixed',
                'value' => 100.00,
                'applies_to' => 'volume',
                'applies_to_id' => null,
                'min_purchase' => 500.00,
                'max_discount' => null,
                'valid_from' => Carbon::now()->subMonths(2),
                'valid_until' => null,
                'usage_limit' => null,
                'used_count' => rand(5, 15),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(2),
                'updated_at' => Carbon::now(),
            ],

            // Loyalty Member Discount
            [
                'name' => 'Gold Member Discount',
                'code' => 'GOLD25',
                'type' => 'percentage',
                'value' => 25.00,
                'applies_to' => 'loyalty',
                'applies_to_id' => null,
                'min_purchase' => 100.00,
                'max_discount' => 200.00,
                'valid_from' => Carbon::now()->subMonths(1),
                'valid_until' => Carbon::now()->addMonths(11),
                'usage_limit' => null,
                'used_count' => rand(20, 35),
                'is_active' => true,
                'created_at' => Carbon::now()->subMonths(1),
                'updated_at' => Carbon::now(),
            ],

            // Referral Program (for referrer)
            [
                'name' => 'Referral Bonus',
                'code' => 'REFERBONUS20',
                'type' => 'percentage',
                'value' => 20.00,
                'applies_to' => 'customer',
                'applies_to_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'min_purchase' => 100.00,
                'max_discount' => 100.00,
                'valid_from' => Carbon::now()->subDays(15),
                'valid_until' => Carbon::now()->addDays(75),
                'usage_limit' => 1,
                'used_count' => rand(3, 8),
                'is_active' => true,
                'created_at' => Carbon::now()->subDays(15),
                'updated_at' => Carbon::now(),
            ],

            // Birthday Discount
            [
                'name' => 'Birthday Special',
                'code' => 'BDAY15',
                'type' => 'percentage',
                'value' => 15.00,
                'applies_to' => 'customer',
                'applies_to_id' => $customers->isNotEmpty() ? $customers->random()->id : null,
                'min_purchase' => null,
                'max_discount' => 50.00,
                'valid_from' => Carbon::now()->subDays(7),
                'valid_until' => Carbon::now()->addDays(23),
                'usage_limit' => 1,
                'used_count' => rand(0, 1),
                'is_active' => true,
                'created_at' => Carbon::now()->subDays(7),
                'updated_at' => Carbon::now(),
            ],
        ];

        // Insert the sample discounts
        foreach ($discounts as $discount) {
            Discount::create($discount);
        }

        $this->command->info('Discounts seeded successfully!');
    }
}