<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Monitoring extends Model
{
    protected $fillable = [
        'tanggal',
        'shift',
        'ok_count',
        'ng_count',
        'ng_visual',
        'machine_status',
        'running',
        'lost_time',
    ];
}
