<?php

use Illuminate\Http\Request;
use App\Http\Controllers\DespachoController;
use Illuminate\Support\Facades\Route;

Route::apiResource('Despacho', DespachoController::class)
    ->parameters(['Despacho' => 'placa'])
    ->middleware('auth:sanctum');

