# Tasks — Spec 001: Roles y permisos

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tabla roles, permisos, rol_permisos en schema.sql | HU-01 | RF-ROL-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/roles (crear rol) | HU-01 | RF-ROL-01, RF-ROL-02 | ✅ Completado | src/modules/roles/roles.service.js |
| 3 | Implementar GET /api/v1/roles (listar paginados) | HU-03 | RF-ROL-06 | ✅ Completado | src/modules/roles/roles.service.js |
| 4 | Implementar GET /api/v1/roles/buscar?q= | HU-04 | RF-ROL-07 | ✅ Completado | src/modules/roles/roles.service.js |
| 5 | Implementar GET /api/v1/roles/:id (detalle) | HU-05 | RF-ROL-08 | ✅ Completado | src/modules/roles/roles.service.js |
| 6 | Implementar PUT /api/v1/roles/:id (editar) | HU-02 | RF-ROL-03, RF-ROL-04, RF-ROL-05 | ✅ Completado | src/modules/roles/roles.service.js |
| 7 | Implementar PATCH /api/v1/roles/:id/estado | HU-06 | RF-ROL-09, RF-ROL-10 | ✅ Completado | src/modules/roles/roles.service.js |
| 8 | Implementar DELETE /api/v1/roles/:id | HU-07 | RF-ROL-11 | ✅ Completado | src/modules/roles/roles.service.js |
| 9 | Implementar POST /api/v1/roles/:id/permisos | HU-08 | RF-ROL-12, RF-ROL-13 | ✅ Completado | src/modules/roles/roles.service.js |
| 10 | Implementar GET /api/v1/roles/:id/permisos | HU-09 | RF-ROL-14, RF-ROL-15 | ✅ Completado | src/modules/roles/roles.service.js |
| 11 | Implementar DELETE /api/v1/roles/:id/permisos/:idPermiso | HU-11 | RF-ROL-16, RF-ROL-17 | ✅ Completado | src/modules/roles/roles.service.js |
| 12 | Pruebas de éxito y error para cada endpoint | HU-01 a 11 | RF-ROL-01 a 17 | ⏳ Pendiente | test/roles.test.js |
