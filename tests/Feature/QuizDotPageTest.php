<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('home page renders the landing inertia component', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('landing'));
});

test('login page renders the redesigned auth login component', function () {
    $response = $this->get(route('login'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('auth/login'));
});

test('register page renders the redesigned auth register component', function () {
    $response = $this->get(route('register'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('auth/register'));
});

test('guests visiting dashboard are redirected to login', function () {
    $response = $this->get(route('dashboard'));

    $response->assertRedirect(route('login'));
});

test('authenticated unverified users can access quiz-dot on dashboard', function () {
    $user = User::factory()->unverified()->create();

    $response = $this->actingAs($user)->get(route('dashboard'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('quiz-dot'));
});

test('quizdot logo and landing visuals exist in public images directory', function () {
    expect(file_exists(public_path('images/quizdot-logo.jpg')))->toBeTrue();
    expect(file_exists(public_path('images/landing-focus-desk.jpg')))->toBeTrue();
    expect(file_exists(public_path('images/landing-timer-precision.jpg')))->toBeTrue();
    expect(file_exists(public_path('images/landing-categories-knowledge.jpg')))->toBeTrue();
});
