# Tasks — Spec 007: Compras

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tablas compras, compra_detalle en schema.sql | HU-52 | RF-COM-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/compras | HU-52 | RF-COM-01, RF-COM-02 | ✅ Completado | src/modules/compras/compras.service.js |
| 3 | Implementar GET /api/v1/compras | HU-54 | RF-COM-05 | ✅ Completado | src/modules/compras/compras.service.js |
| 4 | Implementar GET /api/v1/compras/buscar?q= | HU-55 | RF-COM-06 | ✅ Completado | src/modules/compras/compras.service.js |
| 5 | Implementar GET /api/v1/compras/:id | HU-56 | RF-COM-07 | ✅ Completado | src/modules/compras/compras.service.js |
| 6 | Implementar PATCH /api/v1/compras/:id/anulacion | HU-57 | RF-COM-08, RF-COM-09 | ✅ Completado | src/modules/compras/compras.service.js |
| 7 | Implementar GET /api/v1/compras/:id/pdf | HU-58 | RF-COM-10 | ✅ Completado | src/modules/compras/compras.service.js |
| 8 | Implementar GET /api/v1/reportes/compras?mes= | HU-59 | RF-COM-11 | ✅ Completado | src/modules/compras/compras.service.js |
| 9 | Pruebas de éxito y error para cada endpoint | HU-52 a 59 | RF-COM-01 a 11 | ⏳ Pendiente | test/compras.test.js |
