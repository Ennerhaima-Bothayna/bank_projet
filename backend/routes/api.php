<?php

use App\Http\Controllers\AccountController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClientController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    
    
    Route::get('/clients/search/{cin}', [ClientController::class, 'searchByCIN']);
    Route::post('/clients', [ClientController::class, 'store']);
    
    
    Route::post('/accounts', [AccountController::class, 'store']);
    Route::post('/accounts/create-full', [AccountController::class, 'createAccountForClient']);
    
    
    Route::get('/stats/daily', [ClientController::class, 'getDailyStats']);
});
