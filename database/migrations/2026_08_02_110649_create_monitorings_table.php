<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('monitorings', function (Blueprint $table) {
            $table->id();

            $table->date('tanggal');
            $table->integer('shift');

            $table->integer('ok_count')->default(0);
            $table->integer('ng_count')->default(0);
            $table->integer('ng_visual')->default(0);

            $table->string('machine_status')->default('STOP');

            $table->integer('running')->default(0);
            $table->integer('lost_time')->default(0);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('monitorings');
    }
};