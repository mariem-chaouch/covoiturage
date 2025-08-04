<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Trajet extends Model
{
    use HasFactory;

    protected $fillable = [
        'status',
        'depart',
        'destination',
        'date',
        'heure',
        'nbr_place',
        'prix',
        'tel',
        'message',
        'id_user',
    ];

    // Chaque trajet appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
