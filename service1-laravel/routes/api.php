<?php
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/users', function () {
    return response()->json(DB::table('user')->get())
        ->header('Access-Control-Allow-Origin', '*');
});