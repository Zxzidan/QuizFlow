<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landing')->name('home');

Route::middleware(['auth'])->group(function () {
    Route::inertia('dashboard', 'quiz-dot')->name('dashboard');
    Route::inertia('quiz', 'quiz-dot')->name('quiz');
});

require __DIR__.'/settings.php';
