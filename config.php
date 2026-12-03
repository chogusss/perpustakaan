<?php
declare(strict_types=1);

$defaults = [
    'host' => getenv('PERPUS_DB_HOST') ?: '127.0.0.1',
    'port' => getenv('PERPUS_DB_PORT') ?: '3306',
    'database' => getenv('PERPUS_DB_NAME') ?: 'perpustakaan',
    'user' => getenv('PERPUS_DB_USER') ?: 'root',
    'password' => getenv('PERPUS_DB_PASSWORD') ?: '',
    'loan_days' => 7,
];
$local = __DIR__ . '/config.local.php';
return is_file($local) ? array_replace($defaults, require $local) : $defaults;
