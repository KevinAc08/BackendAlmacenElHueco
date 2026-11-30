# Plan — Spec 007: Compras

## Objetivo
Registrar compras a proveedores con productos, cantidades y costos; actualizar existencias y costo promedio; consultar, anular y documentar en PDF.

## Historias de usuario cubiertas
- HU-52 — Crear una compra (RF-COM-01, RF-COM-02)
- HU-53 — Gestionar productos de la compra (RF-COM-03, RF-COM-04)
- HU-54 — Listar compras (RF-COM-05)
- HU-55 — Buscar compras (RF-COM-06)
- HU-56 — Ver detalle de una compra (RF-COM-07)
- HU-57 — Anular una compra (RF-COM-08, RF-COM-09)
- HU-58 — Generar PDF de una compra (RF-COM-10)
- HU-59 — Generar PDF de compras de un periodo (RF-COM-11)

## Reglas de negocio (RN)
- RN-01: Compra requiere proveedor activo, fecha no futura, al menos un producto.
- RN-02: Las compras suman existencias y recalculan costo promedio en transacción.
- RN-03: No se pueden modificar productos de una compra ya registrada.
- RN-04: Al anular, se descienden existencias (sin dejar negativas) en transacción.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/compras | Crear compra |
| GET | /api/v1/compras | Listar compras paginadas |
| GET | /api/v1/compras/buscar?q= | Buscar compras |
| GET | /api/v1/compras/:id | Detalle de compra |
| PATCH | /api/v1/compras/:id/anulacion | Anular compra |
| GET | /api/v1/compras/:id/pdf | PDF de una compra |
| GET | /api/v1/reportes/compras?mes= | PDF de compras del mes |

## Trazabilidad
- Spec: specs/007-compras/spec.md
- Implementación: src/modules/compras/
- Depende de: 005-productos, 006-proveedores
- Pruebas: test/compras.test.js (por crear)
