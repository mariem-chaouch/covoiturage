<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        // Évite les doublons
        if (!User::where('email', 'admin@gmail.com')->exists()) {
            User::create([
                'nom' => 'Admin',
                'prenom' => 'Admin',
                'email' => 'admin@gmail.com',
                'password' => Hash::make('admin123'), 
                'role' => 'admin',
            ]);
        }
    }
}

