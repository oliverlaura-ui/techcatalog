# TechCatalog

Catálogo universitario de equipos, marcas y especificaciones técnicas desarrollado para SIS-215.

## Tecnologías

- Frontend: React 19, TypeScript, Vite, React Router y Axios.
- Backend: PHP 8, PDO y Apache/XAMPP.
- Base de datos: MariaDB/MySQL.
- Autenticación: JWT HS256 con expiración y autorización por roles.

## Requisitos

- XAMPP con Apache, PHP 8.2 o superior y MariaDB.
- Node.js 20 o superior y npm.
- Git.

## Instalación

1. Clona o copia el proyecto dentro de `C:\xampp\htdocs\techcatalog`.
2. Importa [database/schema.sql](database/schema.sql) desde phpMyAdmin o mediante:

   ```powershell
   C:\xampp\mysql\bin\mysql.exe -uroot < C:\xampp\htdocs\techcatalog\database\schema.sql
   ```

3. Configura el backend:

   ```powershell
   Copy-Item C:\xampp\htdocs\techcatalog\backend\.env.example C:\xampp\htdocs\techcatalog\backend\.env
   ```

   Edita `backend/.env` con las credenciales locales y reemplaza `JWT_SECRET` por una cadena aleatoria de al menos 32 caracteres.

4. Genera los usuarios de demostración desde CLI:

   ```powershell
   C:\xampp\php\php.exe C:\xampp\htdocs\techcatalog\backend\seed_users.php
   ```

   Este script solo puede ejecutarse desde terminal y utiliza `password_hash()` para almacenar las contraseñas.

5. Instala las dependencias del frontend:

   ```powershell
   Set-Location C:\xampp\htdocs\techcatalog\frontend
   npm.cmd install
   Copy-Item .env.example .env
   ```

6. Inicia el frontend:

   ```powershell
   npm.cmd run dev
   ```

La aplicación estará disponible en `http://localhost:5173` y la API en `http://localhost/techcatalog/api`.

## Usuarios de demostración

- Administrador: `admin@techcatalog.test` / `Admin123!`
- Invitado: `invitado@techcatalog.test` / `Invitado123!`

Estas cuentas son exclusivamente para demostración local. Cambia sus credenciales en cualquier entorno compartido.

## Comandos de validación

```powershell
Set-Location C:\xampp\htdocs\techcatalog\frontend
npm.cmd run lint
npm.cmd run build
```

## API

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/marcas`
- `GET /api/equipos`
- `GET /api/equipos/:id`
- `POST /api/equipos`
- `PUT /api/equipos/:id`
- `DELETE /api/equipos/:id`

Los endpoints de equipos requieren JWT. Las operaciones de escritura requieren el rol `admin`.

## Seguridad

- No publiques `backend/.env`, claves privadas ni credenciales reales.
- Usa `.env.example` como plantilla con valores ficticios.
- El archivo `backend/.env` está excluido por `.gitignore`.
