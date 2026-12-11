<?php

declare(strict_types=1);

namespace TechCatalog\Http;

final class Router
{
    /** @var array<int, array{method:string,path:string,handler:callable,middleware:array<int, callable>}> */
    private array $rutas = [];

    public function get(string $ruta, callable $handler, array $middleware = []): void
    {
        $this->agregar('GET', $ruta, $handler, $middleware);
    }

    public function post(string $ruta, callable $handler, array $middleware = []): void
    {
        $this->agregar('POST', $ruta, $handler, $middleware);
    }

    public function put(string $ruta, callable $handler, array $middleware = []): void
    {
        $this->agregar('PUT', $ruta, $handler, $middleware);
    }

    public function delete(string $ruta, callable $handler, array $middleware = []): void
    {
        $this->agregar('DELETE', $ruta, $handler, $middleware);
    }

    private function agregar(string $metodo, string $ruta, callable $handler, array $middleware): void
    {
        $this->rutas[] = compact('metodo', 'ruta', 'handler', 'middleware');
    }

    public function dispatch(string $metodo, string $ruta): void
    {
        foreach ($this->rutas as $definicion) {
            if ($definicion['metodo'] !== $metodo) {
                continue;
            }

            $patron = preg_replace('#\{([a-zA-Z_][a-zA-Z0-9_]*)\}#', '(?P<$1>[0-9]+)', $definicion['ruta']);
            if (!preg_match('#^' . $patron . '$#', $ruta, $coincidencias)) {
                continue;
            }

            $parametros = array_filter($coincidencias, 'is_string', ARRAY_FILTER_USE_KEY);
            foreach ($definicion['middleware'] as $middleware) {
                $middleware();
            }
            $definicion['handler']($parametros);
            return;
        }

        Response::error('Ruta no encontrada.', 404);
    }
}
