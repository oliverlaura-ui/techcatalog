<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Este script solo puede ejecutarse desde CLI.' . PHP_EOL);
}

require_once __DIR__ . '/config/bootstrap.php';

$usuarios = [
    ['Administrador TechCatalog', 'admin@techcatalog.test', 'Admin123!', 'admin'],
    ['Invitado TechCatalog', 'invitado@techcatalog.test', 'Invitado123!', 'invitado'],
];

$equipos = [
    ['Dell', 'XPS 15', '9520', 'Laptop', 'Intel Core i7-12700H', '16 GB DDR5', '512 GB SSD NVMe', '15.6" FHD+', 'Datos de ejemplo: portátil premium para desarrollo y productividad.', 14500, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80'],
    ['Apple', 'MacBook Air', 'M3', 'Laptop', 'Apple M3', '16 GB unified', '512 GB SSD', '13.6" Liquid Retina', 'Datos de ejemplo: ultraligero para estudio y trabajo móvil.', 16900, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'],
    ['Lenovo', 'ThinkPad X1 Carbon', 'Gen 12', 'Laptop', 'Intel Core i7-1260P', '16 GB LPDDR5', '1 TB SSD NVMe', '14" WUXGA', 'Datos de ejemplo: equipo empresarial compacto y resistente.', 15900, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80'],
    ['ASUS', 'ROG Strix G16', 'G614', 'Gaming', 'Intel Core i9-13980HX', '32 GB DDR5', '1 TB SSD NVMe', '16" QHD 165 Hz', 'Datos de ejemplo: computadora gaming de alto rendimiento.', 22500, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'],
    ['HP', 'ProDesk 400', 'G9', 'Desktop', 'Intel Core i5-14500', '16 GB DDR4', '512 GB SSD', 'Sin pantalla', 'Datos de ejemplo: desktop compacto para oficinas.', 9800, 'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=900&q=80'],
    ['Samsung', 'Galaxy Tab S9', 'SM-X710', 'Tablet', 'Qualcomm Snapdragon 8 Gen 2', '12 GB', '256 GB', '11" Dynamic AMOLED 2X', 'Datos de ejemplo: tablet para creatividad y entretenimiento.', 8900, 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=80'],
    ['ASUS', 'ProArt Mouse MD300', 'MD300', 'Accesorio', 'Sensor óptico 8K DPI', 'Batería recargable', 'USB-C / Bluetooth', 'N/N', 'Datos de ejemplo: ratón ergonómico para productividad.', 790, 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80'],
    ['MSI', 'Modern 14', 'C13M', 'Laptop', 'Intel Core i7-1355U', '16 GB DDR4', '512 GB SSD', '14" FHD', 'Datos de ejemplo: portátil ligero para trabajo cotidiano.', 10500, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80'],
];

try {
    $db = conectar();
    $db->beginTransaction();

    $usuarioStmt = $db->prepare('INSERT INTO usuarios (nombre, email, password, rol)
        VALUES (:nombre, :email, :password, :rol)
        ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), password = VALUES(password), rol = VALUES(rol)');

    foreach ($usuarios as [$nombre, $email, $password, $rol]) {
        $usuarioStmt->execute([
            'nombre' => $nombre,
            'email' => $email,
            'password' => password_hash($password, PASSWORD_DEFAULT),
            'rol' => $rol,
        ]);
    }

    $marcaStmt = $db->prepare('SELECT id FROM marcas WHERE nombre = :nombre');
    $equipoExistenteStmt = $db->prepare('SELECT id FROM equipos WHERE marca_id = :marca_id AND modelo = :modelo');
    $equipoInsertStmt = $db->prepare('INSERT INTO equipos
        (marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento, pantalla, descripcion, precio, imagen_url, estado)
        VALUES (:marca_id, :nombre, :modelo, :categoria, :procesador, :ram, :almacenamiento, :pantalla, :descripcion, :precio, :imagen_url, :estado)');
    $equipoUpdateStmt = $db->prepare('UPDATE equipos SET nombre = :nombre, categoria = :categoria,
        procesador = :procesador, ram = :ram, almacenamiento = :almacenamiento, pantalla = :pantalla,
        descripcion = :descripcion, precio = :precio, imagen_url = :imagen_url, estado = :estado
        WHERE id = :id');

    foreach ($equipos as [$marca, $nombre, $modelo, $categoria, $procesador, $ram, $almacenamiento, $pantalla, $descripcion, $precio, $imagen]) {
        $marcaStmt->execute(['nombre' => $marca]);
        $marcaId = $marcaStmt->fetchColumn();
        if (!$marcaId) {
            throw new RuntimeException('No existe la marca requerida: ' . $marca);
        }

        $datosEquipo = [
            'marca_id' => $marcaId,
            'nombre' => $nombre,
            'modelo' => $modelo,
            'categoria' => $categoria,
            'procesador' => $procesador,
            'ram' => $ram,
            'almacenamiento' => $almacenamiento,
            'pantalla' => $pantalla,
            'descripcion' => $descripcion,
            'precio' => $precio,
            'imagen_url' => $imagen,
            'estado' => 'activo',
        ];

        $equipoExistenteStmt->execute(['marca_id' => $marcaId, 'modelo' => $modelo]);
        $equipoId = $equipoExistenteStmt->fetchColumn();
        if ($equipoId) {
            $equipoUpdateStmt->execute([
                'nombre' => $datosEquipo['nombre'],
                'categoria' => $datosEquipo['categoria'],
                'procesador' => $datosEquipo['procesador'],
                'ram' => $datosEquipo['ram'],
                'almacenamiento' => $datosEquipo['almacenamiento'],
                'pantalla' => $datosEquipo['pantalla'],
                'descripcion' => $datosEquipo['descripcion'],
                'precio' => $datosEquipo['precio'],
                'imagen_url' => $datosEquipo['imagen_url'],
                'estado' => $datosEquipo['estado'],
                'id' => $equipoId,
            ]);
        } else {
            $equipoInsertStmt->execute($datosEquipo);
        }
    }

    $db->commit();
    echo "Usuarios y datos de ejemplo registrados correctamente.\n";
    echo "Admin: admin@techcatalog.test / Admin123!\n";
    echo "Invitado: invitado@techcatalog.test / Invitado123!\n";
} catch (Throwable $error) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    fwrite(STDERR, 'Error: ' . $error->getMessage() . PHP_EOL);
    exit(1);
}
