<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Monitoring;

class MonitoringApiController extends Controller
{
    public function store(Request $request)
    {
        $shift = $this->getShift();

        $monitoring = Monitoring::updateOrCreate(
            [
                'tanggal' => now()->toDateString(),
                'shift' => $shift,
            ],
            [
                [
                'ok_count' => $request->ok_count,
                'ng_count' => $request->ng_count,
                'ng_visual' => $request->ng_visual,
                'machine_status' => $request->machine_status,
                'running' => $request->running,
                'lost_time' => $request->lost_time,
                ]
            ]
        );

        return response()->json([
            'success' => true,
            'data' => $monitoring
        ]);
    }

    private function getShift()
    {
        $hour = now()->hour;

        if ($hour >= 8 && $hour < 16) {
            return 1;
        }

        if ($hour >= 16 && $hour < 24) {
            return 2;
        }

        return 3;
    }
}