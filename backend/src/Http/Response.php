<?php

declare(strict_types=1);

namespace TechCatalog\Http;

final class Response
{
    public static function headers(): void
    {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        $allowed = array_map('trim', explode(',', env('CORS_ALLOWED_ORIGINS', 'http://localhost:5173')));

        if ($origin !== '' && in_array($origin, $allowed, true)) {
            header('Access-Control-Allow-Origin: ' . $origin);
            header('Vary: Origin');
        }

        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
        header('Content-Type: application/json; charset=utf-8');
    }

    public static function json(array $datos, int $estado = 200): never
    {
        http_response_code($estado);
        echo json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    public static function success(array $datos = [], string $mensaje = '', int $estado = 200): never
    {
        self::json(['success' => true, 'message' => $mensaje, ...$datos], $estado);
    }

    public static function error(string $mensaje, int $estado = 400, array $errores = []): never
    {
        $respuesta = ['success' => false, 'message' => $mensaje];
        if ($errores !== []) {
            $respuesta['errors'] = $errores;
        }
        self::json($respuesta, $estado);
    }

    public static function noContent(): never
    {
        http_response_code(204);
        exit;
    }
}
