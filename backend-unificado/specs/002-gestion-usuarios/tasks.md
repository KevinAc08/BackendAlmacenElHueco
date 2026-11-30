# Tasks — Spec 002: Gestión de usuarios

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tabla usuarios en schema.sql | HU-12 | RF-USR-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/usuarios | HU-12 | RF-USR-01, RF-USR-02 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 3 | Implementar GET /api/v1/usuarios (listar) | HU-13 | RF-USR-03 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 4 | Implementar GET /api/v1/usuarios/buscar?q= | HU-14 | RF-USR-04 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 5 | Implementar GET /api/v1/usuarios/:id | HU-15 | RF-USR-05 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 6 | Implementar PUT /api/v1/usuarios/:id | HU-16 | RF-USR-06 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 7 | Implementar PATCH /api/v1/usuarios/:id/estado | HU-17 | RF-USR-07 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 8 | Implementar DELETE /api/v1/usuarios/:id | HU-18 | RF-USR-08, RF-USR-09 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 9 | Implementar GET /api/v1/usuarios/me | HU-19 | RF-USR-10 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 10 | Implementar PUT /api/v1/usuarios/me | HU-20 | RF-USR-11 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 11 | Implementar GET /api/v1/reportes/usuarios | HU-21 | RF-USR-12 | ✅ Completado | src/modules/usuarios/usuarios.service.js |
| 12 | Pruebas de éxito y error para cada endpoint | HU-12 a 21 | RF-USR-01 a 12 | ⏳ Pendiente | test/usuarios.test.js |
