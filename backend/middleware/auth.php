<?php

declare(strict_types=1);

require_once __DIR__ . '/../helpers/response.php';

function requireAuth(): int
{
    if (!isset($_SESSION['user_id']) || !is_int($_SESSION['user_id'])) {
        jsonResponse(false, 'Unauthorized.', null, 401);
    }
    return $_SESSION['user_id'];
}
