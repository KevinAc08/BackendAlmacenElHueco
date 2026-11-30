# Tasks — Spec 003: Gestión de acceso

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Implementar POST /api/v1/auth/login (JWT) | HU-22 | RF-ACC-01, RF-ACC-02 | ✅ Completado | src/modules/acceso/acceso.service.js |
| 2 | Implementar POST /api/v1/auth/logout | HU-23 | RF-ACC-03 | ✅ Completado | src/modules/acceso/acceso.service.js |
| 3 | Implementar POST /api/v1/auth/recuperar | HU-24 | RF-ACC-04 | ✅ Completado | src/modules/acceso/acceso.service.js |
| 4 | Implementar POST /api/v1/auth/restablecer | HU-25 | RF-ACC-05 | ✅ Completado | src/modules/acceso/acceso.service.js |
| 5 | Implementar POST /api/v1/auth/registro | HU-26 | RF-ACC-06, RF-ACC-07 | ✅ Completado | src/modules/acceso/acceso.service.js |
| 6 | Agregar middleware de autenticación JWT real | HU-22 a 26 | RF-ACC-01 | ✅ Completado | src/middlewares/auth.middleware.js |
| 7 | Pruebas de éxito y error (credenciales inválidas, token expirado) | HU-22 a 26 | RF-ACC-01 a 07 | ⏳ Pendiente | test/acceso.test.js |
