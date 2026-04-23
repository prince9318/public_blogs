<?php

declare(strict_types=1);

class User
{
    public static function findByEmail(PDO $pdo, string $email): array|false
    {
        $query = $pdo->prepare('SELECT id, name, email, password FROM users WHERE email = :email LIMIT 1');
        $query->execute(['email' => $email]);
        return $query->fetch();
    }

    public static function create(PDO $pdo, string $name, string $email, string $passwordHash): int
    {
        $query = $pdo->prepare('INSERT INTO users (name, email, password) VALUES (:name, :email, :password)');
        $query->execute([
            'name' => $name,
            'email' => $email,
            'password' => $passwordHash,
        ]);
        return (int)$pdo->lastInsertId();
    }
}
