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
    Schema::create('backup_logs', function (Blueprint $table) {
        $table->id();
        $table->string('filename');      // e.g., moraineco_backup_2026_03_29.sql
        $table->bigInteger('size_bytes'); // To show file size (MB/KB)
        $table->string('status');        // 'success' or 'failed'
        $table->foreignId('user_id')->constrained(); // Who performed the backup
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('backup_logs');
    }
};
