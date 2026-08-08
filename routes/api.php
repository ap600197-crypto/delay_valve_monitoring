<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MonitoringApiController;

Route::post('/monitoring', [MonitoringApiController::class, 'store']);