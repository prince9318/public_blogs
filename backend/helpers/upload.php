<?php

declare(strict_types=1);

require_once __DIR__ . '/response.php';

function saveUploadedPostImage(array $file): string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        jsonResponse(false, 'Image upload failed.', null, 422);
    }

    $tmpName = (string)($file['tmp_name'] ?? '');
    $size = (int)($file['size'] ?? 0);

    if ($tmpName === '' || !is_uploaded_file($tmpName)) {
        jsonResponse(false, 'Invalid uploaded image.', null, 422);
    }

    if ($size <= 0 || $size > 5 * 1024 * 1024) {
        jsonResponse(false, 'Image size must be between 1 byte and 5MB.', null, 422);
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($tmpName) ?: '';
    $allowedTypes = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/gif' => 'gif',
    ];

    if (!isset($allowedTypes[$mimeType])) {
        jsonResponse(false, 'Only JPG, PNG, WEBP, or GIF images are allowed.', null, 422);
    }

    $uploadDir = realpath(__DIR__ . '/..') . DIRECTORY_SEPARATOR . 'uploads';
    if ($uploadDir === false) {
        jsonResponse(false, 'Upload directory not available.', null, 500);
    }

    if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        jsonResponse(false, 'Could not create upload directory.', null, 500);
    }

    $filename = 'post_' . bin2hex(random_bytes(8)) . '.' . $allowedTypes[$mimeType];
    $targetPath = $uploadDir . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file($tmpName, $targetPath)) {
        jsonResponse(false, 'Could not save uploaded image.', null, 500);
    }

    return '/public-blogs/backend/uploads/' . $filename;
}

function deleteUploadedImageByPath(?string $webPath): void
{
    if ($webPath === null || $webPath === '') {
        return;
    }

    $prefix = '/public-blogs/backend/uploads/';
    if (!str_starts_with($webPath, $prefix)) {
        return;
    }

    $filename = basename($webPath);
    $localPath = realpath(__DIR__ . '/..') . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . $filename;

    if (is_file($localPath)) {
        @unlink($localPath);
    }
}
