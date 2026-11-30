# Tasks — Spec 008: Clientes

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tabla clientes en schema.sql | HU-60 | RF-CLI-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/clientes | HU-60 | RF-CLI-01, RF-CLI-02 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 3 | Implementar GET /api/v1/clientes | HU-61 | RF-CLI-03 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 4 | Implementar GET /api/v1/clientes/buscar?q= | HU-62 | RF-CLI-04 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 5 | Implementar GET /api/v1/clientes/:id | HU-63 | RF-CLI-05 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 6 | Implementar PUT /api/v1/clientes/:id | HU-64 | RF-CLI-06 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 7 | Implementar PATCH /api/v1/clientes/:id/estado | HU-66 | RF-CLI-08 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 8 | Implementar DELETE /api/v1/clientes/:id | HU-65 | RF-CLI-07 | ✅ Completado | src/modules/clientes/clientes.service.js |
| 9 | Pruebas de éxito y error para cada endpoint | HU-60 a 66 | RF-CLI-01 a 08 | ⏳ Pendiente | test/clientes.test.js |
