<?php

declare(strict_types=1);

namespace TechCatalog\Middleware;

use TechCatalog\Http\Response;
use TechCatalog\Security\JwtService;
use Throwable;

final class AuthMiddleware
{
    public static function handle(): array
    {
        $cabecera = $_SERVER['HTTP_AUTHORIZATION']
            ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
            ?? (function_exists('apache_request_headers') ? (apache_request_headers()['Authorization'] ?? '') : '');
        if (!preg_match('/^Bearer\s+(.+)$/i', $cabecera, $coincidencias)) {
            Response::error('Autenticación requerida.', 401);
        }

        try {
            $payload = (new JwtService())->verify($coincidencias[1]);
        } catch (Throwable) {
            Response::error('Token inválido o expirado.', 401);
        }

        $usuario = conectar()->prepare('SELECT id, nombre, email, rol FROM usuarios WHERE id = :id');
        $usuario->execute(['id' => $payload['sub'] ?? 0]);
        $datos = $usuario->fetch();

        if (!$datos) {
            Response::error('Usuario no encontrado.', 401);
        }

        return $datos;
    }
}
