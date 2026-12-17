<?php

use Inertia\Testing\AssertableInertia as Assert;

test('home page renders the quiz-dot inertia component', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('quiz-dot'));
});

test('quizdot logo asset exists in public images directory', function () {
    expect(file_exists(public_path('images/quizdot-logo.jpg')))->toBeTrue();
});
