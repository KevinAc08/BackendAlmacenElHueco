# Plan — Spec 008: Clientes

## Objetivo
Gestionar la información de los clientes, su tipo (mayorista/detal), ciudad y vendedor asignado.

## Historias de usuario cubiertas
- HU-60 — Registrar un cliente (RF-CLI-01, RF-CLI-02)
- HU-61 — Ver clientes registrados (RF-CLI-03)
- HU-62 — Buscar clientes (RF-CLI-04)
- HU-63 — Ver detalle de un cliente (RF-CLI-05)
- HU-64 — Actualizar datos de un cliente (RF-CLI-06)
- HU-65 — Eliminar un cliente sin pedidos (RF-CLI-07)
- HU-66 — Cambiar estado de un cliente (RF-CLI-08)

## Reglas de negocio (RN)
- RN-01: NIT y razón social únicos para empresas.
- RN-02: Clientes inactivos no pueden hacer pedidos ni compras nuevas.
- RN-03: No se puede eliminar cliente con pedidos asociados.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/clientes | Crear cliente |
| GET | /api/v1/clientes | Listar clientes paginados |
| GET | /api/v1/clientes/buscar?q= | Buscar clientes |
| GET | /api/v1/clientes/:id | Detalle de cliente |
| PUT | /api/v1/clientes/:id | Actualizar cliente |
| PATCH | /api/v1/clientes/:id/estado | Cambiar estado |
| DELETE | /api/v1/clientes/:id | Eliminar cliente (sin pedidos) |

## Trazabilidad
- Spec: specs/008-clientes/spec.md
- Implementación: src/modules/clientes/
- Depende de: 002-gestion-usuarios
- Pruebas: test/clientes.test.js (por crear)
