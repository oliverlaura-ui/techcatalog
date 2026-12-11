<?php

declare(strict_types=1);

function cargarEntorno(string $ruta): void
{
    if (!is_file($ruta)) {
        return;
    }

    foreach (file($ruta, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $linea) {
        $linea = trim($linea);
        if ($linea === '' || str_starts_with($linea, '#') || !str_contains($linea, '=')) {
            continue;
        }

        [$clave, $valor] = explode('=', $linea, 2);
        $clave = trim($clave);
        $valor = trim($valor);

        if (isset($_ENV[$clave]) || getenv($clave) !== false) {
            continue;
        }

        $valor = trim($valor, "\"'");
        putenv($clave . '=' . $valor);
        $_ENV[$clave] = $valor;
        $_SERVER[$clave] = $valor;
    }
}

function env(string $clave, string $predeterminado = ''): string
{
    $valor = $_ENV[$clave] ?? getenv($clave);
    return $valor === false || $valor === null || $valor === '' ? $predeterminado : (string) $valor;
}

cargarEntorno(dirname(__DIR__) . '/.env');
