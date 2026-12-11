<?php

declare(strict_types=1);

namespace TechCatalog\Controllers;

use PDO;
use TechCatalog\Http\Response;
use TechCatalog\Support\Validator;

final class EquipmentController
{
    private const SELECT = 'SELECT e.id, e.marca_id, m.nombre AS marca, e.nombre, e.modelo, e.categoria,
        e.procesador, e.ram, e.almacenamiento, e.pantalla, e.descripcion, e.precio,
        e.imagen_url, e.estado, e.creado_en, e.actualizado_en
        FROM equipos e INNER JOIN marcas m ON m.id = e.marca_id';

    public static function index(): void
    {
        $consulta = conectar()->query(self::SELECT . ' ORDER BY e.creado_en DESC');
        Response::success(['equipment' => $consulta->fetchAll()]);
    }

    public static function show(array $parametros): void
    {
        $consulta = conectar()->prepare(self::SELECT . ' WHERE e.id = :id');
        $consulta->execute(['id' => (int) $parametros['id']]);
        $equipo = $consulta->fetch();

        if (!$equipo) {
            Response::error('Equipo no encontrado.', 404);
        }
        Response::success(['equipment' => $equipo]);
    }

    public static function store(): void
    {
        $datos = self::datosValidados();
        $sql = 'INSERT INTO equipos (marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
            pantalla, descripcion, precio, imagen_url, estado)
            VALUES (:marca_id, :nombre, :modelo, :categoria, :procesador, :ram, :almacenamiento,
            :pantalla, :descripcion, :precio, :imagen_url, :estado)';
        $consulta = conectar()->prepare($sql);
        $consulta->execute($datos);

        $id = (int) conectar()->lastInsertId();
        self::show(['id' => (string) $id]);
    }

    public static function update(array $parametros): void
    {
        $id = (int) $parametros['id'];
        $datos = self::datosValidados();
        $sql = 'UPDATE equipos SET marca_id = :marca_id, nombre = :nombre, modelo = :modelo,
            categoria = :categoria, procesador = :procesador, ram = :ram,
            almacenamiento = :almacenamiento, pantalla = :pantalla, descripcion = :descripcion,
            precio = :precio, imagen_url = :imagen_url, estado = :estado WHERE id = :id';
        $consulta = conectar()->prepare($sql);
        $consulta->execute([...$datos, 'id' => $id]);

        if ($consulta->rowCount() === 0) {
            self::exists($id);
        }
        self::show(['id' => (string) $id]);
    }

    public static function destroy(array $parametros): void
    {
        $consulta = conectar()->prepare('DELETE FROM equipos WHERE id = :id');
        $consulta->execute(['id' => (int) $parametros['id']]);
        if ($consulta->rowCount() === 0) {
            Response::error('Equipo no encontrado.', 404);
        }
        Response::success([], 'Equipo eliminado correctamente.');
    }

    private static function datosValidados(): array
    {
        $entrada = Validator::jsonBody();
        $marcaId = Validator::entero($entrada, 'marca_id');
        $marca = conectar()->prepare('SELECT id FROM marcas WHERE id = :id');
        $marca->execute(['id' => $marcaId]);
        if (!$marca->fetchColumn()) {
            Response::error('La marca seleccionada no existe.', 422, ['marca_id' => 'Marca inválida.']);
        }

        return [
            'marca_id' => $marcaId,
            'nombre' => Validator::texto($entrada, 'nombre', 150),
            'modelo' => Validator::texto($entrada, 'modelo', 100),
            'categoria' => Validator::texto($entrada, 'categoria', 100),
            'procesador' => Validator::texto($entrada, 'procesador', 150, false),
            'ram' => Validator::texto($entrada, 'ram', 50, false),
            'almacenamiento' => Validator::texto($entrada, 'almacenamiento', 100, false),
            'pantalla' => Validator::texto($entrada, 'pantalla', 100, false),
            'descripcion' => Validator::texto($entrada, 'descripcion', 5000, false),
            'precio' => Validator::decimal($entrada, 'precio'),
            'imagen_url' => Validator::texto($entrada, 'imagen_url', 500, false),
            'estado' => Validator::estado($entrada),
        ];
    }

    private static function exists(int $id): void
    {
        $consulta = conectar()->prepare('SELECT id FROM equipos WHERE id = :id');
        $consulta->execute(['id' => $id]);
        if (!$consulta->fetchColumn()) {
            Response::error('Equipo no encontrado.', 404);
        }
    }
}
