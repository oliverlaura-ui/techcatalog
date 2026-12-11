<?php

declare(strict_types=1);

namespace TechCatalog\Middleware;

use TechCatalog\Http\Response;

final class RoleMiddleware
{
    public static function requireAdmin(array $usuario): void
    {
        if (($usuario['rol'] ?? '') !== 'admin') {
            Response::error('No tienes permisos para realizar esta acción.', 403);
        }
    }
}
