<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../models/Post.php';

requireMethod('GET');

jsonResponse(true, 'Posts fetched.', Post::all($pdo));
