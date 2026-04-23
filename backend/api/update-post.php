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
    $postId = (int)($_POST['id'] ?? 0);
    $title = trim((string)($_POST['title'] ?? ''));
    $content = trim((string)($_POST['content'] ?? ''));
} else {
    $input = getJsonInput();
    $postId = (int)($input['id'] ?? 0);
    $title = trim((string)($input['title'] ?? ''));
    $content = trim((string)($input['content'] ?? ''));
}

if ($postId <= 0 || $title === '' || $content === '') {
    jsonResponse(false, 'Post ID, title, and content are required.', null, 422);
}

$existingPost = Post::findById($pdo, $postId);
if (!$existingPost) {
    jsonResponse(false, 'Post not found.', null, 404);
}
if ((int)$existingPost['user_id'] !== $userId) {
    jsonResponse(false, 'You are not allowed to edit this post.', null, 403);
}

$imagePath = (string)($existingPost['image_path'] ?? '');
if ($isMultipart && isset($_FILES['image']) && (int)($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
    $newImagePath = saveUploadedPostImage($_FILES['image']);
    deleteUploadedImageByPath($imagePath);
    $imagePath = $newImagePath;
}

Post::update($pdo, $postId, $title, $content, $imagePath !== '' ? $imagePath : null);
$updatedPost = Post::findById($pdo, $postId);

jsonResponse(true, 'Post updated successfully.', $updatedPost);
