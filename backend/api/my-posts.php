<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../models/Post.php';

requireMethod('GET');
$userId = requireAuth();

jsonResponse(true, 'User posts fetched.', Post::byUserId($pdo, $userId));
