<?php

declare(strict_types=1);

class Post
{
    public static function byUserId(PDO $pdo, int $userId): array
    {
        $query = $pdo->prepare(
            'SELECT posts.id, posts.title, posts.content, posts.image_path, posts.user_id, posts.created_at, users.name AS author_name
             FROM posts
             JOIN users ON users.id = posts.user_id
             WHERE posts.user_id = :user_id
             ORDER BY posts.created_at DESC'
        );
        $query->execute(['user_id' => $userId]);
        return $query->fetchAll();
    }

    public static function all(PDO $pdo): array
    {
        $query = $pdo->query(
            'SELECT posts.id, posts.title, posts.content, posts.image_path, posts.user_id, posts.created_at, users.name AS author_name
             FROM posts
             JOIN users ON users.id = posts.user_id
             ORDER BY posts.created_at DESC'
        );
        return $query->fetchAll();
    }

    public static function findById(PDO $pdo, int $id): array|false
    {
        $query = $pdo->prepare(
            'SELECT posts.id, posts.title, posts.content, posts.image_path, posts.user_id, posts.created_at, users.name AS author_name
             FROM posts
             JOIN users ON users.id = posts.user_id
             WHERE posts.id = :id
             LIMIT 1'
        );
        $query->execute(['id' => $id]);
        return $query->fetch();
    }

    public static function create(PDO $pdo, string $title, string $content, int $userId, ?string $imagePath = null): int
    {
        $query = $pdo->prepare('INSERT INTO posts (title, content, image_path, user_id) VALUES (:title, :content, :image_path, :user_id)');
        $query->execute([
            'title' => $title,
            'content' => $content,
            'image_path' => $imagePath,
            'user_id' => $userId,
        ]);
        return (int)$pdo->lastInsertId();
    }

    public static function update(PDO $pdo, int $id, string $title, string $content, ?string $imagePath): void
    {
        $query = $pdo->prepare(
            'UPDATE posts SET title = :title, content = :content, image_path = :image_path WHERE id = :id'
        );
        $query->execute([
            'id' => $id,
            'title' => $title,
            'content' => $content,
            'image_path' => $imagePath,
        ]);
    }
}
