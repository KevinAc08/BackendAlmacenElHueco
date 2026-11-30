# API Almacén El Hueco — Backend Unificado

API REST monolítica en Node.js 20 + Express + MySQL 8 para el sistema de gestión de compras, inventario y ventas del Almacén El Hueco (Medellín).

## Stack (Constitución del proyecto)

- **Backend:** Node.js 20 LTS + Express, ES Modules, arquitectura por capas (routes → controllers → services → repositories).
- **Base de datos:** MySQL 8 con `mysql2/promise`, pool de conexiones, sin ORM.
- **Autenticación:** JWT + bcrypt, roles y permisos.
- **API versionada:** `/api/v1`.
- **Respuesta uniforme:** `{ ok, data, meta, error }`.

## Especificaciones (spec-kit)

12 specs de dominio + 1 spec adicional de API externa:

| Spec | Módulo | Endpoints |
|------|--------|-----------|
| 001 | Roles y permisos | `/api/v1/roles`, `/api/v1/roles/:id/permisos` |
| 002 | Gestión de usuarios | `/api/v1/usuarios`, `/api/v1/usuarios/me` |
| 003 | Gestión de acceso | `/api/v1/auth/login`, `/api/v1/auth/registro` |
| 004 | Categorías | `/api/v1/categorias` |
| 005 | Productos | `/api/v1/productos`, `/api/v1/catalogo` |
| 006 | Proveedores | `/api/v1/proveedores` |
| 007 | Compras | `/api/v1/compras` |
| 008 | Clientes | `/api/v1/clientes` |
| 009 | Pedidos | `/api/v1/pedidos` |
| 010 | Créditos y abonos | `/api/v1/creditos`, `/api/v1/abonos` |
| 011 | Ventas | `/api/v1/ventas` |
| 012 | Desempeño | `/api/v1/indicadores/*` |
| 013 | **Geocodificación y distancia (API externa)** | `/api/v1/geocodificacion/*`, `/api/v1/entrega/*` |

## Instalación y ejecución

```powershell
# 1. Clonar/entrar al repositorio
cd backend-unificado

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
Copy-Item .env.example .env
# Editar .env con DB_*, JWT_SECRET, OPENROUTESERVICE_API_KEY, etc.

# 4. Cargar esquema y datos semilla en MySQL 8
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql

# 5. Iniciar en modo desarrollo
npm run dev

# 6. Probar
npm test
```

El servidor escucha en `http://localhost:3000`. `GET /health` verifica que arrancó.

## API externa — Geocodificación y distancia (Spec 013)

Consume **Nominatim** (búsqueda e inversa) y **OpenRouteService** (distancia/ruta).

Variables necesarias en `.env`:
- `OPENROUTESERVICE_API_KEY` — clave de OpenRouteService.
- `NOMINATIM_BASE_URL` — default `https://nominatim.openstreetmap.org`.
- `OPENROUTESERVICE_BASE_URL` — default `https://api.openrouteservice.org`.
- `GEO_CACHE_TTL_SECONDS` — default `3600`.
- `ENVIO_COSTO_POR_KM` — default `2500` (COP).

Endpoints:
- `GET /api/v1/geocodificacion/buscar?q=...`
- `GET /api/v1/geocodificacion/inversa?lat=&lon=`
- `GET /api/v1/entrega/distancia?lon_origen=&lat_origen=&lon_destino=&lat_destino=`
- `GET /api/v1/entrega/costo?lon_origen=&lat_origen=&lon_destino=&lat_destino=`

Manejo de errores 502/503/504 cuando las APIs externas fallen; caché en memoria con TTL.

## Pruebas

```powershell
npm test
```

Las pruebas usan `node:test` y cubren health check, pedidos, ventas, créditos/abonos y geocodificación.

## Documentación de pruebas por spec

- Postman: `docs/postman/coleccion-almacen-el-hueco.postman_collection.json` (por crear con Newman).
- Swagger: por agregar (`swagger-jsdoc` / `swagger-ui-express`) si se requiere documentación interactiva.

## Estructura del repositorio

```
backend-unificado/
├── specs/NNN-modulo/{spec.md, plan.md, tasks.md}
├── src/{app.js, server.js, config/, middlewares/, modules/, utils/}
├── database/{schema.sql, seed.sql, CAMBIOS.md}
├── test/*.test.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Entregables de la rúbrica

- `schema.sql` — esquema MySQL 8 unificado.
- `seed.sql` — datos semilla con al menos 5 registros realistas por recurso.
- `CAMBIOS.md` — historial de cambios de base de datos.
- `README.md` — documentación de instalación y endpoints.
- `.env.example` — variables de entorno sin secretos reales.
- Tag `v1.0.0` en `main`.

## Integración pendiente

Los módulos de acceso (login real con bcrypt), roles, usuarios y clientes tienen estructura funcional sobre MySQL pero requieren validación express-validator/Joi/Zod y pruebas completas por espec antes del cierre de Sprint.
