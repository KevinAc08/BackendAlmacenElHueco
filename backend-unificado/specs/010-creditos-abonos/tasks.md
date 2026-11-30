# Tasks — Spec 010: Créditos y abonos

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tablas creditos, abonos, recordatorios en schema.sql | HU-80 | RF-CRE-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar POST /api/v1/creditos | HU-80 | RF-CRE-01 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 3 | Implementar GET /api/v1/creditos | HU-81 | RF-CRE-02 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 4 | Implementar GET /api/v1/creditos/por-vencer | HU-91 | RF-CRE-12 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 5 | Implementar POST /api/v1/creditos/:id/recordatorio | HU-92 | RF-CRE-13 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 6 | Implementar GET /api/v1/creditos/:id | HU-82 | RF-CRE-03 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 7 | Implementar PATCH /api/v1/creditos/:id/estado | HU-83 | RF-CRE-04 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 8 | Implementar PATCH /api/v1/creditos/:id/anulacion | HU-84 | RF-CRE-05 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 9 | Implementar GET /api/v1/clientes/me/creditos | HU-93 | RF-CRE-14 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 10 | Implementar POST /api/v1/pedidos/:id/abonos | HU-85 | RF-CRE-06 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 11 | Implementar POST /api/v1/clientes/me/pedidos/:id/abonos | HU-85 | RF-CRE-06 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 12 | Implementar PATCH /api/v1/abonos/:id/verificacion | HU-86 | RF-CRE-07 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 13 | Implementar GET /api/v1/abonos | HU-87 | RF-CRE-08 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 14 | Implementar GET /api/v1/clientes/me/abonos | HU-94 | RF-CRE-15 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 15 | Implementar GET /api/v1/abonos/:id | HU-88 | RF-CRE-09 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 16 | Implementar PATCH /api/v1/abonos/:id/anulacion | HU-89 | RF-CRE-10 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 17 | Implementar GET /api/v1/abonos/:id/pdf | HU-90 | RF-CRE-11 | ✅ Completado | src/modules/creditos/creditos.service.js |
| 18 | Pruebas de éxito y error para cada endpoint | HU-80 a 94 | RF-CRE-01 a 15 | ⏳ Pendiente | test/creditos-abonos.test.js |
