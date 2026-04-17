<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UpdateProductSizesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Product::where('category', 'Scarpe')->update(['sizes' => '37,38,39,40,41']);
    
        // Esempio: aggiorna tutti i prodotti della categoria 'Vestiti'
        \App\Models\Product::where('category', 'Vestiti')->update(['sizes' => 'S,M,L,XL']);
    }
}
