<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Market extends Model
{
    // 1. AGGIUNGI QUESTO ARRAY (Assicurati che i nomi corrispondano alle colonne del DB)
    protected $fillable = [
        'name', 
        'location', 
        'date', 
        'cover_image', 
        'description'
    ];

    // 2. LA TUA RELAZIONE ESISTENTE
    public function media()
    {
        return $this->hasMany(MarketMedia::class);
    }   
}