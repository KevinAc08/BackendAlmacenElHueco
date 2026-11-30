# API Almacén El Hueco

API REST Node.js + Express para los módulos de pedidos, créditos y abonos, y ventas.

## Requisitos

- Node.js 20
- MySQL 8 (opcional para el arranque actual; el esquema se encuentra en `database/schema.sql`)

## Inicio

```powershell
npm install
Copy-Item .env.example .env
npm start
```

## Pruebas

```powershell
npm test
```

## Endpoints

- Pedidos: base `/api/v1/pedidos` y `/api/v1/clientes/me/pedidos`
- Créditos y abonos: base `/api/v1/creditos` y `/api/v1/abonos`
- Ventas: base `/api/v1/ventas`, `/api/v1/reportes/ventas` y facturación desde `/api/v1/pedidos/:id/venta`

Los endpoints usan el sobre uniforme `{ ok, data, meta, error }`. Mientras no se configure un repositorio MySQL, la aplicación mantiene datos en memoria para permitir demostraciones y pruebas.
