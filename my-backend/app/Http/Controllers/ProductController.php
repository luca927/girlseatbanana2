<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    public function store(Request $request) 
{
    // 1. Validazione: aggiungiamo il controllo sul file 'image'
    $request->validate([
        'name' => 'required',
        'price' => 'required|numeric',
        'category' => 'required',
        'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048', // max 2MB
    ]);

    // 2. Prepariamo i dati (escludendo l'immagine per ora)
    $data = $request->all();
    
    // Gestione stock di default
    if (!isset($data['stock'])) {
        $data['stock'] = 0; 
    }

    // 3. GESTIONE FILE (Il cuore della modifica)
    if ($request->hasFile('image')) {
        // Salva il file nella cartella 'public/products' dentro lo storage
        $path = $request->file('image')->store('products', 'public');
        
        // Trasformiamo il percorso interno in un URL raggiungibile dal browser
        // Questo scriverà nel DB qualcosa tipo: http://127.0.0.1:8000/storage/products/nomefoto.jpg
        $data['image_url'] = asset('storage/' . $path);
    }

    // 4. Creazione del prodotto con l'URL dell'immagine salvata
    $product = Product::create($data);

    return response()->json([
        "status" => "success", 
        "message" => "Prodotto creato con immagine!",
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
