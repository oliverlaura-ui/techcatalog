<?php

declare(strict_types=1);

require_once __DIR__ . '/config/bootstrap.php';

use TechCatalog\Http\Response;

Response::headers();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    Response::noContent();
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = preg_replace('#^/techcatalog/(?:api|backend(?:/index\.php)?)(?=/|$)#', '', $path) ?? $path;
$path = '/' . trim($path, '/');
$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

try {
    $router = require __DIR__ . '/routes/api.php';
    $router->dispatch($method, $path);
} catch (Throwable $error) {
    error_log('[TechCatalog] ' . $error->getMessage());
    Response::error('Error interno del servidor.', 500);
}
