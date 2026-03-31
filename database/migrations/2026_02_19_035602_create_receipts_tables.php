<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Receipts table
        Schema::create('receipts', function (Blueprint $table) {
            $table->id();
            $table->string('receipt_number')->unique();
            $table->enum('type', ['sale', 'service', 'job', 'estimate'])->default('sale');
            $table->enum('status', ['draft', 'pending', 'completed', 'paid', 'cancelled', 'refunded'])->default('draft');
            
            // Customer info
            $table->foreignId('customer_id')->constrained()->onDelete('cascade');
            $table->string('customer_name');
            $table->string('customer_email')->nullable();
            $table->string('customer_phone')->nullable();
            $table->string('customer_company')->nullable();
            $table->text('customer_address')->nullable();
            $table->string('customer_city')->nullable();
            $table->string('customer_state')->nullable();
            $table->string('customer_zip')->nullable();
            $table->string('customer_tax_id')->nullable();
            
            // Related entities (optional)
            $table->foreignId('vehicle_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('job_id')->nullable()->constrained('calibration_jobs')->nullOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete(); // Cashier/creator
            
            // Dates
            $table->timestamp('receipt_date');
            $table->timestamp('paid_at')->nullable();
            $table->timestamp('due_date')->nullable();
            
            // Financial
            $table->decimal('subtotal', 10, 2)->default(0);
            $table->decimal('discount_total', 10, 2)->default(0);
            $table->decimal('tax_total', 10, 2)->default(0);
            $table->decimal('shipping_total', 10, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->decimal('amount_paid', 10, 2)->default(0);
            $table->decimal('balance_due', 10, 2)->default(0);
            
            // Payment info
            $table->enum('payment_method', ['cash', 'credit_card', 'debit_card', 'bank_transfer', 'check', 'other'])->nullable();
            $table->string('payment_reference')->nullable();
            $table->text('payment_notes')->nullable();
            
            // Notes
            $table->text('notes')->nullable();
            $table->text('terms')->nullable();
            
            // Business info (snapshot at time of receipt)
            $table->string('business_name');
            $table->string('business_address');
            $table->string('business_city');
            $table->string('business_state');
            $table->string('business_zip');
            $table->string('business_phone');
            $table->string('business_email');
            $table->string('business_website')->nullable();
            $table->string('business_tax_id')->nullable();
            $table->string('business_logo')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
            
            // Indexes
            $table->index('receipt_number');
            $table->index('status');
            $table->index('type');
            $table->index('receipt_date');
            $table->index('customer_id');
            $table->index('vehicle_id');
            $table->index('job_id');
        });

        // Receipt items table
        Schema::create('receipt_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('receipt_id')->constrained()->onDelete('cascade');
            
            // Item type and reference
            $table->enum('type', ['part', 'service', 'labor', 'fee'])->default('part');
            $table->foreignId('part_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('service_id')->nullable()->constrained()->nullOnDelete();
            
            // Item details (snapshot)
            $table->string('description');
            $table->string('sku')->nullable();
            $table->integer('quantity')->default(1);
            $table->decimal('unit_price', 10, 2)->default(0);
            $table->decimal('discount_percentage', 5, 2)->default(0);
            $table->decimal('discount_amount', 10, 2)->default(0);
            $table->decimal('tax_rate', 5, 2)->default(0);
            $table->decimal('tax_amount', 10, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            
            // Additional data
            $table->json('metadata')->nullable(); // For service notes, labor hours, etc.
            
            $table->timestamps();
            
            $table->index('receipt_id');
            $table->index('part_id');
        });

        // Receipt payments table (for partial payments)
        Schema::create('receipt_payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('receipt_id')->constrained()->onDelete('cascade');
            
            $table->decimal('amount', 10, 2);
            $table->enum('payment_method', ['cash', 'credit_card', 'debit_card', 'bank_transfer', 'check', 'other']);
            $table->string('payment_reference')->nullable();
            $table->timestamp('payment_date');
            $table->text('notes')->nullable();
            
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete(); // Who processed payment
            
            $table->timestamps();
            
            $table->index('receipt_id');
            $table->index('payment_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('receipt_payments');
        Schema::dropIfExists('receipt_items');
        Schema::dropIfExists('receipts');
    }
};