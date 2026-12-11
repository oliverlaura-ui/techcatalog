<?php

declare(strict_types=1);

namespace TechCatalog\Security;

use RuntimeException;

final class JwtService
{
    public function create(array $datos): string
    {
        $ahora = time();
        $payload = [
            'iss' => env('JWT_ISSUER', 'techcatalog'),
            'aud' => env('JWT_AUDIENCE', 'techcatalog-client'),
            'iat' => $ahora,
            'nbf' => $ahora,
            'exp' => $ahora + (int) env('JWT_TTL_SECONDS', '3600'),
            ...$datos,
        ];

        $cabecera = self::base64UrlEncode(json_encode(['alg' => 'HS256', 'typ' => 'JWT'], JSON_THROW_ON_ERROR));
        $contenido = self::base64UrlEncode(json_encode($payload, JSON_THROW_ON_ERROR));
        $firma = self::base64UrlEncode(hash_hmac('sha256', $cabecera . '.' . $contenido, $this->secret(), true));

        return $cabecera . '.' . $contenido . '.' . $firma;
    }

    public function verify(string $token): array
    {
        $partes = explode('.', $token);
        if (count($partes) !== 3) {
            throw new RuntimeException('Token inválido.');
        }

        [$cabecera, $contenido, $firma] = $partes;
        $firmaEsperada = self::base64UrlEncode(hash_hmac('sha256', $cabecera . '.' . $contenido, $this->secret(), true));
        if (!hash_equals($firmaEsperada, $firma)) {
            throw new RuntimeException('Firma inválida.');
        }

        $payload = json_decode(self::base64UrlDecode($contenido), true, 512, JSON_THROW_ON_ERROR);
        $ahora = time();

        if (($payload['exp'] ?? 0) <= $ahora || ($payload['nbf'] ?? $ahora) > $ahora) {
            throw new RuntimeException('Token expirado.');
        }

        if (($payload['iss'] ?? '') !== env('JWT_ISSUER', 'techcatalog')
            || ($payload['aud'] ?? '') !== env('JWT_AUDIENCE', 'techcatalog-client')) {
            throw new RuntimeException('Token no válido para esta aplicación.');
        }

        return $payload;
    }

    private function secret(): string
    {
        $secreto = env('JWT_SECRET');
        if (strlen($secreto) < 32) {
            throw new RuntimeException('JWT_SECRET debe tener al menos 32 caracteres.');
        }
        return $secreto;
    }

    private static function base64UrlEncode(string $valor): string
    {
        return rtrim(strtr(base64_encode($valor), '+/', '-_'), '=');
    }

    private static function base64UrlDecode(string $valor): string
    {
        $relleno = 4 - (strlen($valor) % 4);
        if ($relleno < 4) {
            $valor .= str_repeat('=', $relleno);
        }
        return base64_decode(strtr($valor, '-_', '+/'), true) ?: '';
    }
}
