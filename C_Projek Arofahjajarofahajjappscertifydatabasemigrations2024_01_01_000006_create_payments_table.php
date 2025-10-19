<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('invoice_id')->constrained()->onDelete('cascade');
            $table->string('midtrans_transaction_id')->unique();
            $table->enum('event', ['capture', 'settlement', 'pending', 'deny', 'cancel', 'expire']);
            $table->json('payload');
            $table->decimal('gross_amount', 12, 2);
            $table->string('payment_type');
            $table->string('bank')->nullable();
            $table->string('va_number')->nullable();
            $table->timestamp('transaction_time');
            $table->timestamp('settled_at')->nullable();
            $table->timestamps();

            $table->index(['invoice_id', 'event']);
            $table->index('midtrans_transaction_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};