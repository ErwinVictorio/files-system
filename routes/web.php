<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FolderController;

Route::get('/', function () {
    return inertia('Home');
});


Route::post('/create-folder', [FolderController::class, 'store'])->name('folders.store');