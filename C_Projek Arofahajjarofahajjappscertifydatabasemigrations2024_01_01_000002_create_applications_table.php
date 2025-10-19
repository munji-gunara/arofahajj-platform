<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('applicant_id')->constrained('users')->onDelete('cascade');
            $table->enum('type', ['PPIU', 'PIHK', 'KBIHU', 'Pembimbing', 'Lainnya']);
            $table->enum('status', [
                'draft',
                'submitted',
                'screening',
                'revision_required',
                'audit_scheduled',
                'audited',
                'approved',
                'rejected',
                'invoiced',
                'paid',
                'certified',
                'expired'
            ])->default('draft');
            $table->json('form_data')->nullable();
            $table->text('notes')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('rejected_at')->nullable();
            $table->timestamp('certified_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'type']);
            $table->index('applicant_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};