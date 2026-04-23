<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../models/Post.php';

requireMethod('GET');
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) {
    jsonResponse(false, 'Invalid post ID.', null, 422);
}

$post = Post::findById($pdo, $id);
if (!$post) {
    jsonResponse(false, 'Post not found.', null, 404);
}

jsonResponse(true, 'Post fetched.', $post);
