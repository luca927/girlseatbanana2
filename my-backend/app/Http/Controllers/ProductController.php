<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    public function store(Request $request) 
{
    // 1. Validazione (opzionale ma consigliata per evitare il 500 se mancano dati)
    $validated = $request->validate([
        'name' => 'required',
        'price' => 'required|numeric',
        'category' => 'required',
        'description' => 'nullable',
        'image_url' => 'nullable',
        'stock' => 'nullable|integer',
        'sizes' => 'nullable|string'
    ]);

    // 2. Creazione (UNA SOLA VOLTA)
    // Usiamo merge per assicurarci che stock abbia un valore se non arriva da React
    $data = $request->all();
    if (!isset($data['stock'])) {
        $data['stock'] = 0; 
    }

    $product = Product::create($data);

    return response()->json([
        "status" => "success", 
        "message" => "Prodotto creato!",
        "product" => $product
    ], 201);
}

    public function index() {
    // Prendi gli ultimi 10 record, ordinati dal più recente
    return Product::orderBy('created_at', 'desc')->take(10)->get();
    }

    public function show($id) {
        $product = Product::findOrFail($id);

        return response()->json($product);
    }

    public function update(Request $request, $id) {
        $product = Product::findOrFail($id);
        $product->update($request->all());

        return response()->json([
            "status" => "success", 
            "message" => "Prodotto aggiornato!",
            "product" => $product
        ]);
    }

    public function destroy($id) {
        Product::destroy($id);
        return response()->json(null, 204);
    }

}
