<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use App\Models\Trajet;
use Illuminate\Support\Facades\Auth;
class AfficheController extends Controller
{
    /**

     * Show a list of all of the application's users.

     */

     public function users() 
    {
        $users = DB::table('users')->get();
        return  ['users' => $users];
    }
    public function trajets() 
    {
        $trajets= DB::table('trajets')->get();
        return  ['trajets' => $trajets];
    }
   public function ajoutTrajet(Request $request)
{
    $rules = [
        'status' => 'required|string|in:conducteur,passager',
        'depart' => 'required|string|max:255',
        'destination' => 'required|string|max:255',
        'date' => 'required|date',
        'heure' => 'nullable|date_format:H:i',
        'nbr_place' => 'required|integer|min:1',
        'prix' => $request->status === 'conducteur' ? 'required|integer|min:0' : 'nullable',
        'tel' => 'required|digits:8',
        'message' => 'nullable|string',
    ];

    $validator = Validator::make($request->all(), $rules);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }
    
   

    $trajet = Trajet::create([
        'id_user' => Auth::id(),
        'status' => $request->status,
        'depart' => $request->depart,
        'destination' => $request->destination,
        'date' => $request->date,
        'heure' => $request->heure,
        'nbr_place' => $request->nbr_place,
        'prix' => $request->prix,
        'tel' => $request->tel,
        'message' => $request->message,
    ]);
   

    return response()->json([
        'status' => 'success',
        'message' => 'Trajet enregistré avec succès',
        'trajet' => $trajet,
    ], 201);
}
    public function affichetrajet($id)
    {
        $trajet = DB::table('trajets')

        ->join('users', 'users.id', '=', 'trajets.id_user')

        ->select('users.id','users.nom','users.prenom')
        ->where('trajets.id', $id)
        ->get()
        ->first();
        return response()->json($trajet);
    }
    public function ajoutres(Request $request)
    {
        $request->validate([
            'id_trajet' => 'required|exists:trajets,id',
        ]);

        $userId = Auth::id();


        $exists = DB::table('reservations')
            ->where('id_user', $userId)
            ->where('id_trajet', $request->id_trajet)
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'Réservation déjà existante.'], 409);
        }

        DB::table('reservations')->insert([
            'id_user' => $userId,
            'id_trajet' => $request->id_trajet,
            'created_at' => now(),
            'updated_at' => now()
        ]);
         // Décrémentation du nombre de places
        DB::table('trajets')
        ->where('id', $request->id_trajet)
        ->decrement('nbr_place');
        return response()->json(['message' => 'Réservation effectuée avec succès.'], 201);
    }

}
