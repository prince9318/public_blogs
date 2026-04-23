<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../models/User.php';

requireMethod('POST');
$input = getJsonInput();

$name = trim((string)($input['name'] ?? ''));
$email = trim((string)($input['email'] ?? ''));
$password = (string)($input['password'] ?? '');

if ($name === '' || $email === '' || $password === '') {
    jsonResponse(false, 'Name, email, and password are required.', null, 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(false, 'Invalid email format.', null, 422);
}
if (strlen($password) < 6) {
    jsonResponse(false, 'Password must be at least 6 characters.', null, 422);
}
if (User::findByEmail($pdo, $email)) {
    jsonResponse(false, 'Email already registered.', null, 409);
}

$userId = User::create($pdo, $name, $email, password_hash($password, PASSWORD_DEFAULT));
$_SESSION['user_id'] = $userId;
$_SESSION['user_name'] = $name;
$_SESSION['user_email'] = $email;

jsonResponse(true, 'Signup successful.', [
    'id' => $userId,
    'name' => $name,
    'email' => $email,
], 201);
