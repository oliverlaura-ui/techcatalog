# TechCatalog Frontend

Aplicación React + TypeScript + Vite para el catálogo de equipos tecnológicos.

## Requisitos

- Node.js
- API PHP disponible en `http://localhost/techcatalog/api`

## Desarrollo

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

La URL de la API puede ajustarse mediante `VITE_API_URL`.

## Validación

```powershell
npm run lint
npm run build
```
