<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lost_times', function (Blueprint $table) {
            $table->id();

            $table->date('tanggal');

            $table->time('start_time');
            $table->time('end_time');

            $table->integer('duration');

            $table->string('reason');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lost_times');
    }
};