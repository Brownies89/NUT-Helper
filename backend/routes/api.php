<?php

use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::get('/ping', function () {
        return response()->json([
            'status' => 'ok',
            'application' => 'NUT-Helper',
            'version' => '1.0'
        ]);
    });

});