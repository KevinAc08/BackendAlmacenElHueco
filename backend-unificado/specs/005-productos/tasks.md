# Tasks — Spec 005: Productos y existencias

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tablas productos, producto_imagenes, movimientos_inventario | HU-34 | RF-PRD-01, RF-PRD-03 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/productos | HU-34 | RF-PRD-01 a 04 | ✅ Completado | src/modules/productos/productos.service.js |
| 3 | Implementar POST /api/v1/productos/:id/imagenes | HU-34 | RF-PRD-04 | ✅ Completado | src/modules/productos/productos.service.js |
| 4 | Implementar PUT /api/v1/productos/:id | HU-35 | RF-PRD-05 a 07 | ✅ Completado | src/modules/productos/productos.service.js |
| 5 | Implementar PATCH /api/v1/productos/:id/estado | HU-36 | RF-PRD-08 a 10 | ✅ Completado | src/modules/productos/productos.service.js |
| 6 | Implementar GET /api/v1/productos/sin-ventas?meses= | HU-36 | RF-PRD-10 | ✅ Completado | src/modules/productos/productos.service.js |
| 7 | Implementar GET /api/v1/productos | HU-37 | RF-PRD-11, RF-PRD-12 | ✅ Completado | src/modules/productos/productos.service.js |
| 8 | Implementar GET /api/v1/productos/buscar?q= | HU-38 | RF-PRD-13 | ✅ Completado | src/modules/productos/productos.service.js |
| 9 | Implementar GET /api/v1/productos/:id | HU-39 | RF-PRD-14 | ✅ Completado | src/modules/productos/productos.service.js |
| 10 | Implementar GET /api/v1/productos/:id/comportamiento | HU-40 | RF-PRD-15 | ✅ Completado | src/modules/productos/productos.service.js |
| 11 | Implementar DELETE /api/v1/productos/:id | HU-41 | RF-PRD-16, RF-PRD-17 | ✅ Completado | src/modules/productos/productos.service.js |
| 12 | Implementar GET /api/v1/productos/existencias-bajas | HU-42 | RF-PRD-18, RF-PRD-19 | ✅ Completado | src/modules/productos/productos.service.js |
| 13 | Implementar POST /api/v1/productos/:id/ajustes | HU-43 | RF-PRD-20 a 22 | ✅ Completado | src/modules/productos/productos.service.js |
| 14 | Implementar GET /api/v1/productos/:id/movimientos | HU-43 | RF-PRD-22 | ✅ Completado | src/modules/productos/productos.service.js |
| 15 | Implementar GET /api/v1/catalogo | HU-44 | RF-PRD-23, RF-PRD-24 | ✅ Completado | src/modules/productos/productos.service.js |
| 16 | Pruebas de éxito y error para cada endpoint | HU-34 a 44 | RF-PRD-01 a 24 | ⏳ Pendiente | test/productos.test.js |
