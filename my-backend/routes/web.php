<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StatController;

Route::get('/', function () {
    return view('welcome');
});
Route::post('/save-stats', [StatController::class, 'store']);
