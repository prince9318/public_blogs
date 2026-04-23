<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';

requireMethod('GET');
$userId = requireAuth();

jsonResponse(true, 'Authenticated user.', [
    'id' => $userId,
    'name' => (string)($_SESSION['user_name'] ?? ''),
    'email' => (string)($_SESSION['user_email'] ?? ''),
]);
