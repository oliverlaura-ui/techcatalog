<?php

declare(strict_types=1);

namespace TechCatalog\Controllers;

use TechCatalog\Http\Response;
use TechCatalog\Security\JwtService;
use TechCatalog\Support\Validator;

final class AuthController
{
    public static function login(): void
    {
        $datos = Validator::jsonBody();
        $email = strtolower(trim((string) ($datos['email'] ?? '')));
        $password = (string) ($datos['password'] ?? '');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
            Response::error('Credenciales inválidas.', 401);
        }

        $consulta = conectar()->prepare('SELECT id, nombre, email, password, rol FROM usuarios WHERE email = :email');
        $consulta->execute(['email' => $email]);
        $usuario = $consulta->fetch();

        if (!$usuario || !password_verify($password, $usuario['password'])) {
            Response::error('Credenciales inválidas.', 401);
        }

        $token = (new JwtService())->create(['sub' => (int) $usuario['id']]);
        unset($usuario['password']);

        Response::success(['token' => $token, 'user' => $usuario], 'Inicio de sesión exitoso.');
    }

    public static function me(array $usuario): void
    {
        Response::success(['user' => $usuario]);
    }
}
