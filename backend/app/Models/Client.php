<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    protected $fillable = [
        'cin',
        'first_name',
        'last_name',
        'gender',
        'date_of_birth',
        'address',
        'phone_number',
        'operator'
    ];

    public function accounts()
    {
        return $this->hasMany(Account::class);
    }
}
