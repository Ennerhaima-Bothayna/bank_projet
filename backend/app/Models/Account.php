<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    use HasFactory;

    protected $fillable = [
        'account_number',
        'client_id',
        'balance',
        'status',
        'opening_date'
    ];

    public function client()
    {
        return $this->belongsTo(Client::class);
    }
}
