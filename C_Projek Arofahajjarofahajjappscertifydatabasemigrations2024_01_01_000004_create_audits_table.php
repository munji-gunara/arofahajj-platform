<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('audits', function (Blueprint $table) {
            $table->id();
            $table->foreignId('application_id')->constrained()->onDelete('cascade');
            $table->enum('mode', ['desk', 'onsite', 'online']);
            $table->timestamp('schedule_at');
            $table->timestamp('started_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->foreignId('auditor_id')->nullable()->constrained('users')->onDelete('set null');
            $table->json('findings')->nullable();
            $table->enum('result', ['pass', 'fail', 'minor'])->nullable();
            $table->text('notes')->nullable();
            $table->boolean('capa_required')->default(false);
            $table->timestamp('capa_deadline')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['application_id', 'status']);
            $table->index('auditor_id');
            $table->index('schedule_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audits');
    }
};