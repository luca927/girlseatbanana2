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
        Schema::create('markets', function (Blueprint $table) {
            $table->id();
            $table->string('name');         // Es: "Lazy Summer Pop-up"
            $table->string('location');     // Es: "Milano, Navigli"
            $table->date('date');           // Data dell'evento
            $table->string('cover_image');  // L'immagine che si vede nel carousel
            $table->text('description')->nullable(); // Un piccolo racconto della giornata
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('markets');
    }
};
