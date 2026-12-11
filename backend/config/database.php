<?php

declare(strict_types=1);

function conectar(): PDO
{
    static $conexion;

    if ($conexion instanceof PDO) {
        return $conexion;
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        env('DB_HOST', 'localhost'),
        env('DB_PORT', '3306'),
        env('DB_NAME', 'techcatalog')
    );

    $conexion = new PDO(
        $dsn,
        env('DB_USER', 'root'),
        env('DB_PASSWORD', ''),
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    return $conexion;
}
