<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    // Indichiamo il nome della tabella che hai su phpMyAdmin
    protected $table = 'products'; 

    // Permettiamo a Laravel di scrivere in queste colonne
    protected $fillable = ['name', 'description', 'price', 'category', 'image_url', 'stock', 'sizes'];
}
