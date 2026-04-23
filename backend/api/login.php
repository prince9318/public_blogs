<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../models/User.php';

requireMethod('POST');
$input = getJsonInput();

$email = trim((string)($input['email'] ?? ''));
$password = (string)($input['password'] ?? '');

if ($email === '' || $password === '') {
    jsonResponse(false, 'Email and password are required.', null, 422);
}

$user = User::findByEmail($pdo, $email);
if (!$user || !password_verify($password, (string)$user['password'])) {
    jsonResponse(false, 'Invalid email or password.', null, 401);
}

$_SESSION['user_id'] = (int)$user['id'];
$_SESSION['user_name'] = (string)$user['name'];
$_SESSION['user_email'] = (string)$user['email'];

jsonResponse(true, 'Login successful.', [
    'id' => (int)$user['id'],
    'name' => (string)$user['name'],
    'email' => (string)$user['email'],
]);
