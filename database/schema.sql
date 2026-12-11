-- TechCatalog database schema and demonstration catalog data.
-- Import with phpMyAdmin or mysql.exe before running backend/seed_users.php.

CREATE DATABASE IF NOT EXISTS techcatalog
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE techcatalog;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin', 'invitado') NOT NULL DEFAULT 'invitado',
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS marcas (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT NULL,
  logo_url VARCHAR(500) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_marcas_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS equipos (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  marca_id INT UNSIGNED NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  modelo VARCHAR(100) NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  procesador VARCHAR(150) NULL,
  ram VARCHAR(50) NULL,
  almacenamiento VARCHAR(100) NULL,
  pantalla VARCHAR(100) NULL,
  descripcion TEXT NULL,
  precio DECIMAL(10,2) NULL,
  imagen_url VARCHAR(500) NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_equipos_marca_id (marca_id),
  UNIQUE KEY uq_equipos_marca_modelo (marca_id, modelo),
  CONSTRAINT fk_equipos_marca
    FOREIGN KEY (marca_id) REFERENCES marcas (id)
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO marcas (nombre, descripcion) VALUES
  ('Lenovo', 'Computadoras y laptops'),
  ('HP', 'Computadoras e impresoras'),
  ('ASUS', 'Computadoras y componentes'),
  ('Samsung', 'Celulares y monitores'),
  ('Apple', 'Computadoras y celulares'),
  ('Dell', 'Computadoras y monitores'),
  ('Acer', 'Laptops y computadoras'),
  ('LG', 'Monitores y electrónica'),
  ('Xiaomi', 'Celulares y tecnología'),
  ('MSI', 'Equipos gaming');

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'XPS 15', '9520', 'Laptop', 'Intel Core i7-12700H', '16 GB DDR5',
  '512 GB SSD NVMe', '15.6" FHD+', 'Datos de ejemplo: portátil premium para desarrollo y productividad.',
  14500.00, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'Dell'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'MacBook Air', 'M3', 'Laptop', 'Apple M3', '16 GB unified',
  '512 GB SSD', '13.6" Liquid Retina', 'Datos de ejemplo: ultraligero para estudio y trabajo móvil.',
  16900.00, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'Apple'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'ThinkPad X1 Carbon', 'Gen 12', 'Laptop', 'Intel Core i7-1260P',
  '16 GB LPDDR5', '1 TB SSD NVMe', '14" WUXGA',
  'Datos de ejemplo: equipo empresarial compacto y resistente.',
  15900.00, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'Lenovo'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'ROG Strix G16', 'G614', 'Gaming', 'Intel Core i9-13980HX',
  '32 GB DDR5', '1 TB SSD NVMe', '16" QHD 165 Hz',
  'Datos de ejemplo: computadora gaming de alto rendimiento.',
  22500.00, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'ASUS'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'ProDesk 400', 'G9', 'Desktop', 'Intel Core i5-14500',
  '16 GB DDR4', '512 GB SSD', 'Sin pantalla',
  'Datos de ejemplo: desktop compacto para oficinas.',
  9800.00, 'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'HP'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'Galaxy Tab S9', 'SM-X710', 'Tablet', 'Qualcomm Snapdragon 8 Gen 2',
  '12 GB', '256 GB', '11" Dynamic AMOLED 2X',
  'Datos de ejemplo: tablet para creatividad y entretenimiento.',
  8900.00, 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'Samsung'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'ProArt Mouse MD300', 'MD300', 'Accesorio', 'Sensor óptico 8K DPI',
  'Batería recargable', 'USB-C / Bluetooth', 'N/N',
  'Datos de ejemplo: ratón ergonómico para productividad.',
  790.00, 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'ASUS'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO equipos (
  marca_id, nombre, modelo, categoria, procesador, ram, almacenamiento,
  pantalla, descripcion, precio, imagen_url, estado
)
SELECT m.id, 'Modern 14', 'C13M', 'Laptop', 'Intel Core i7-1355U',
  '16 GB DDR4', '512 GB SSD', '14" FHD',
  'Datos de ejemplo: portátil ligero para trabajo cotidiano.',
  10500.00, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80', 'activo'
FROM marcas m WHERE m.nombre = 'MSI'
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);
