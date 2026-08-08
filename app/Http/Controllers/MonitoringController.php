<?php

namespace App\Http\Controllers;

use App\Models\Monitoring;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MonitoringController extends Controller
{
    public function index()
    {
        $monitoring = Monitoring::latest()->first();

        return Inertia::render('Dashboard', [
            'monitoring' => $monitoring
        ]);
    }
}