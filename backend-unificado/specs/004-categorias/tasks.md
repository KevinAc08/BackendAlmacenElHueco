# Tasks — Spec 004: Categorías de productos

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tabla categorias en schema.sql | HU-27 | RF-CAT-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/categorias | HU-27 | RF-CAT-01, RF-CAT-02 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 3 | Implementar GET /api/v1/categorias | HU-28 | RF-CAT-03 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 4 | Implementar GET /api/v1/categorias/buscar?q= | HU-29 | RF-CAT-04 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 5 | Implementar GET /api/v1/categorias/:id | HU-30 | RF-CAT-05 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 6 | Implementar PUT/PATCH /api/v1/categorias/:id | HU-31 | RF-CAT-06, RF-CAT-07 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 7 | Implementar GET /api/v1/categorias/:id/historial | HU-31 | RF-CAT-06, RF-CAT-07 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 8 | Implementar POST /api/v1/categorias/:id/historial/:historyId/restauracion | HU-31 | RF-CAT-07 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 9 | Implementar DELETE /api/v1/categorias/:id | HU-32 | RF-CAT-08 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 10 | Implementar PATCH /api/v1/categorias/:id/estado | HU-33 | RF-CAT-09 | ✅ Completado | src/modules/categorias/categorias.service.js |
| 11 | Pruebas de éxito y error para cada endpoint | HU-27 a 33 | RF-CAT-01 a 09 | ⏳ Pendiente | test/categorias.test.js |
