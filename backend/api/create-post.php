<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../helpers/upload.php';
require_once __DIR__ . '/../models/Post.php';

requireMethod('POST');
$userId = requireAuth();
$isMultipart = str_contains((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'multipart/form-data');

if ($isMultipart) {
    $title = trim((string)($_POST['title'] ?? ''));
    $content = trim((string)($_POST['content'] ?? ''));
} else {
    $input = getJsonInput();
    $title = trim((string)($input['title'] ?? ''));
    $content = trim((string)($input['content'] ?? ''));
}

if ($title === '' || $content === '') {
    jsonResponse(false, 'Title and content are required.', null, 422);
}
if (strlen($title) > 255) {
    jsonResponse(false, 'Title must be less than 255 characters.', null, 422);
}

$imagePath = null;
if ($isMultipart && isset($_FILES['image']) && (int)($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    $imagePath = saveUploadedPostImage($_FILES['image']);
}

$postId = Post::create($pdo, $title, $content, $userId, $imagePath);
$post = Post::findById($pdo, $postId);

jsonResponse(true, 'Post created successfully.', $post, 201);
