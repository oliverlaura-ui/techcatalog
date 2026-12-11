<?php

declare(strict_types=1);

namespace TechCatalog\Support;

use TechCatalog\Http\Response;

final class Validator
{
    public static function jsonBody(): array
    {
        $contenido = file_get_contents('php://input');
        if ($contenido === false || trim($contenido) === '') {
            Response::error('Se requiere un cuerpo JSON.', 400);
        }

        try {
            $datos = json_decode($contenido, true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            Response::error('El cuerpo debe contener JSON válido.', 400);
        }

        if (!is_array($datos)) {
            Response::error('El cuerpo debe ser un objeto JSON.', 400);
        }

        return $datos;
    }

    public static function texto(array $datos, string $campo, int $maximo, bool $requerido = true): ?string
    {
        $valor = trim((string) ($datos[$campo] ?? ''));
        if ($requerido && $valor === '') {
            Response::error('El campo ' . $campo . ' es obligatorio.', 422, [$campo => 'Este campo es obligatorio.']);
        }
        if (strlen($valor) > $maximo) {
            Response::error('El campo ' . $campo . ' excede el tamaño permitido.', 422, [$campo => 'Máximo ' . $maximo . ' caracteres.']);
        }
        return $valor === '' ? null : $valor;
    }

    public static function entero(array $datos, string $campo, bool $requerido = true): ?int
    {
        $valor = $datos[$campo] ?? null;
        if ($requerido && (!is_numeric($valor) || (int) $valor <= 0)) {
            Response::error('El campo ' . $campo . ' debe ser un entero positivo.', 422, [$campo => 'Valor inválido.']);
        }
        if ($valor === null || $valor === '') {
            return null;
        }
        if (!is_numeric($valor) || (int) $valor <= 0) {
            Response::error('El campo ' . $campo . ' debe ser un entero positivo.', 422, [$campo => 'Valor inválido.']);
        }
        return (int) $valor;
    }

    public static function decimal(array $datos, string $campo, bool $requerido = false): ?float
    {
        $valor = $datos[$campo] ?? null;
        if ($valor === null || $valor === '') {
            if ($requerido) {
                Response::error('El campo ' . $campo . ' es obligatorio.', 422, [$campo => 'Este campo es obligatorio.']);
            }
            return null;
        }
        if (!is_numeric($valor) || (float) $valor < 0) {
            Response::error('El campo ' . $campo . ' debe ser un precio válido.', 422, [$campo => 'Valor inválido.']);
        }
        return round((float) $valor, 2);
    }

    public static function estado(array $datos): string
    {
        $estado = (string) ($datos['estado'] ?? 'activo');
        if (!in_array($estado, ['activo', 'inactivo'], true)) {
            Response::error('El estado debe ser activo o inactivo.', 422, ['estado' => 'Valor inválido.']);
        }
        return $estado;
    }
}
