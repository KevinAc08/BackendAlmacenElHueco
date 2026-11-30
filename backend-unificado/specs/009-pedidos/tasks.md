# Tasks — Spec 009: Pedidos

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tablas pedidos, pedido_detalle en schema.sql | HU-67 | RF-PED-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/pedidos | HU-67 | RF-PED-01 a 03 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 3 | Implementar POST /api/v1/clientes/me/pedidos | HU-68 | RF-PED-04, RF-PED-05 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 4 | Implementar POST /api/v1/pedidos/:id/productos | HU-69 | RF-PED-06 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 5 | Implementar DELETE /api/v1/pedidos/:id/productos/:idProducto | HU-70 | — | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 6 | Implementar PATCH /api/v1/pedidos/:id/estado | HU-71 | RF-PED-07 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 7 | Implementar GET /api/v1/pedidos | HU-72 | RF-PED-08 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 8 | Implementar GET /api/v1/clientes/me/pedidos | HU-72 | RF-PED-08 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 9 | Implementar GET /api/v1/pedidos/por-vencer | HU-77 | RF-PED-13 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 10 | Implementar GET /api/v1/pedidos/:id | HU-74 | RF-PED-10 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 11 | Implementar PATCH /api/v1/pedidos/:id/anulacion | HU-75 | RF-PED-11 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 12 | Implementar GET /api/v1/pedidos/:id/pdf | HU-76 | RF-PED-12 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 13 | Implementar PATCH /api/v1/pedidos/:id/envio | HU-78 | RF-PED-14 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 14 | Implementar GET /api/v1/reportes/pedidos | HU-79 | RF-PED-15 | ✅ Completado | src/modules/pedidos/pedidos.service.js |
| 15 | Pruebas de éxito y error para cada endpoint | HU-67 a 79 | RF-PED-01 a 15 | ⏳ Parcial | test/api.test.js (básico) |
