<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('public_verifications', function (Blueprint $table) {
            $table->id();
            $table->string('serial');
            $table->string('status');
            $table->text('result')->nullable();
            $table->string('requester_ip');
            $table->text('user_agent');
            $table->timestamp('verified_at');
            $table->timestamps();

            $table->index('serial');
            $table->index('verified_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('public_verifications');
    }
};