<?php

declare(strict_types=1);

namespace TechCatalog\Controllers;

use TechCatalog\Http\Response;

final class BrandController
{
    public static function index(): void
    {
        $marcas = conectar()->query('SELECT id, nombre, descripcion, logo_url FROM marcas ORDER BY nombre')->fetchAll();
        Response::success(['brands' => $marcas]);
    }
}
