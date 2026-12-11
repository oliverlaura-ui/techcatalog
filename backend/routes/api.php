<?php

declare(strict_types=1);

use TechCatalog\Controllers\AuthController;
use TechCatalog\Controllers\BrandController;
use TechCatalog\Controllers\EquipmentController;
use TechCatalog\Http\Router;
use TechCatalog\Middleware\AuthMiddleware;
use TechCatalog\Middleware\RoleMiddleware;

$router = new Router();

$router->post('/auth/login', static fn (): mixed => AuthController::login());
$router->get('/auth/me', static fn (array $params): mixed => AuthController::me(AuthMiddleware::handle()), []);
$router->get('/marcas', static fn (): mixed => BrandController::index());
$router->get('/equipos', static fn (): mixed => EquipmentController::index(), [
    static fn (): array => AuthMiddleware::handle(),
]);
$router->get('/equipos/{id}', static fn (array $params): mixed => EquipmentController::show($params), [
    static fn (): array => AuthMiddleware::handle(),
]);

$admin = [
    static function (): array {
        $usuario = AuthMiddleware::handle();
        RoleMiddleware::requireAdmin($usuario);
        return $usuario;
    },
];

$router->post('/equipos', static fn (): mixed => EquipmentController::store(), $admin);
$router->put('/equipos/{id}', static fn (array $params): mixed => EquipmentController::update($params), $admin);
$router->delete('/equipos/{id}', static fn (array $params): mixed => EquipmentController::destroy($params), $admin);

return $router;
