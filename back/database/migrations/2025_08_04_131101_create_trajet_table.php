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
        Schema::create('trajets', function (Blueprint $table) {
            $table->id(); 
            $table->string('status');
            $table->string('depart');
            $table->string('destination');
            $table->date('date');
            $table->time('heure')->nullable();
            $table->integer('nbr_place');
            $table->unsignedInteger('prix')->nullable();
            $table->string('tel', 8); 
            $table->string('message')->nullable();
            $table->foreignId('id_user')->constrained('users')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trajets'); 
    }
};
