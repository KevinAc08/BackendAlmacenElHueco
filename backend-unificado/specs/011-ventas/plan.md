# Plan — Spec 011: Ventas

## Objetivo
Gestionar ventas directas y facturación de pedidos con margen, IVA, comprobante, consulta, anulación y exportación.

## Historias de usuario cubiertas
- HU-95 — Crear una venta (RF-VEN-01)
- HU-96 — Confirmar una venta (RF-VEN-02)
- HU-97 — Agregar productos a una venta (RF-VEN-03)
- HU-98 — Quitar producto de una venta (RF-VEN-04)
- HU-99 — Listar ventas (RF-VEN-05)
- HU-100 — Generar reporte de ventas (RF-VEN-06)
- HU-101 — Anular una venta (RF-VEN-07)
- HU-102 — Generar comprobante PDF de una venta (RF-VEN-08)
- HU-103 — Facturar un pedido como venta (RF-VEN-09)

## Reglas de negocio (RN)
- RN-01: Solo ventas en estado en_proceso se pueden modificar.
- RN-02: Al confirmar, la venta pasa a confirmada con fecha de confirmación.
- RN-03: Al facturar un pedido, la venta queda confirmada y el pedido pasa a entregado.
- RN-04: No se pueden incluir ventas anuladas en reportes.

## Endpoints API REST sugerida
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/v1/ventas | Crear venta |
| PATCH | /api/v1/ventas/:id/confirmacion | Confirmar venta |
| POST | /api/v1/ventas/:id/productos | Agregar producto |
| DELETE | /api/v1/ventas/:id/productos/:idProducto | Quitar producto |
| GET | /api/v1/ventas | Listar ventas paginadas |
| GET | /api/v1/reportes/ventas | Reporte de ventas (PDF/XLSX) |
| PATCH | /api/v1/ventas/:id/anulacion | Anular venta |
| GET | /api/v1/ventas/:id/comprobante.pdf | Comprobante PDF |
| GET | /api/v1/ventas/:id | Detalle de venta |
| POST | /api/v1/pedidos/:id/venta | Facturar pedido como venta |

## Trazabilidad
- Spec: specs/011-ventas/spec.md
- Implementación: src/modules/ventas/
- Depende de: 009-pedidos
- Pruebas: test/ventas.test.js (por crear)
