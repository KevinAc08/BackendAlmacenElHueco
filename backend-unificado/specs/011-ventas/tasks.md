# Tasks — Spec 011: Ventas

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tablas ventas, venta_detalle en schema.sql | HU-95 | RF-VEN-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/ventas | HU-95 | RF-VEN-01 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 3 | Implementar PATCH /api/v1/ventas/:id/confirmacion | HU-96 | RF-VEN-02 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 4 | Implementar POST /api/v1/ventas/:id/productos | HU-97 | RF-VEN-03 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 5 | Implementar DELETE /api/v1/ventas/:id/productos/:idProducto | HU-98 | RF-VEN-04 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 6 | Implementar GET /api/v1/ventas | HU-99 | RF-VEN-05 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 7 | Implementar GET /api/v1/reportes/ventas | HU-100 | RF-VEN-06 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 8 | Implementar PATCH /api/v1/ventas/:id/anulacion | HU-101 | RF-VEN-07 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 9 | Implementar GET /api/v1/ventas/:id/comprobante.pdf | HU-102 | RF-VEN-08 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 10 | Implementar GET /api/v1/ventas/:id | — | RF-VEN-08 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 11 | Implementar POST /api/v1/pedidos/:id/venta | HU-103 | RF-VEN-09 | ✅ Completado | src/modules/ventas/ventas.service.js |
| 12 | Pruebas de éxito y error para cada endpoint | HU-95 a 103 | RF-VEN-01 a 09 | ⏳ Parcial | test/api.test.js (básico) |
