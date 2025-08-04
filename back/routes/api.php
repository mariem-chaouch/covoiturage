<?php

use App\Http\Controllers\AfficheController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Editcontroller;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
Route::middleware('auth:sanctum')->post('/ajtrajet', [AfficheController::class, 'ajoutTrajet']);
Route::middleware('auth:sanctum')->post('/ajres', [AfficheController::class, 'ajoutres']);
Route::get('/trajets', [AfficheController::class, 'trajets']);
Route::controller(AuthController::class)->group(function(){
    Route::post('register','register');
    Route::post('login','login');
    Route::get('userdetail','userDetails');
});
Route::get('/afficheuser',[AfficheController::class,'users']);
Route::get('/affichetrajet',[AfficheController::class,'trajets']);
Route::delete('/users/{id}', [\App\Http\Controllers\DeleteController::class, 'deleteUser'])
    ->name('users.delete')
    ->middleware('auth:sanctum');
Route::put('/users/{id}', [Editcontroller::class, 'edituser'])->middleware('auth:sanctum');
Route::get('/trajet/{id}', [AfficheController::class, 'affichetrajet']);
