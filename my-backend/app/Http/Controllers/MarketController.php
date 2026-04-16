<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Market;

class MarketController extends Controller
{
    public function index() {
        // Restituisce tutti i mercatini per il Carousel
        return Market::all();
    }

    public function show($id) {
        // Carica il mercatino insieme a tutti i suoi media (foto/video)
        return Market::with('media')->findOrFail($id);
    }

    public function store(Request $request) {
    // Validazione base
        $validated = $request->validate([
            'name' => 'required|string',
            'location' => 'required|string',
            'date' => 'required|string',
            'foto_abito' => 'nullable|string',
            'description' => 'nullable|string',
        ]);

        // Crea il mercatino nel database
        $market = Market::create($validated);

        return response()->json($market, 201);
    }

    // Per Eliminare
    public function destroy($id) {
        \App\Models\Market::destroy($id);
        return response()->json(['message' => 'Eliminato']);
    }

    // Per Modificare
    public function update(Request $request, $id) {
        $market = \App\Models\Market::findOrFail($id);
        $market->update($request->all());
        return response()->json($market);
    }
}
