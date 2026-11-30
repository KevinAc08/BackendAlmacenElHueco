# Tasks — Spec 012: Desempeño organizacional

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tabla indicadores_cache en schema.sql | HU-104 | RF-DES-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar GET /api/v1/indicadores/ventas-comparativo | HU-104 | RF-DES-01 | ✅ Completado | src/modules/desempeno/desempeno.service.js |
| 3 | Implementar GET /api/v1/indicadores/pareto-productos | HU-105 | RF-DES-02 | ✅ Completado | src/modules/desempeno/desempeno.service.js |
| 4 | Implementar GET /api/v1/indicadores/ventas-categoria | HU-106 | RF-DES-03 | ✅ Completado | src/modules/desempeno/desempeno.service.js |
| 5 | Implementar GET /api/v1/indicadores/compras-ganancias?mes= | HU-107 | RF-DES-04 | ✅ Completado | src/modules/desempeno/desempeno.service.js |
| 6 | Restringir indicadores al rol Administrador | HU-104 a 107 | RF-DES-03 | ✅ Completado | src/modules/desempeno/desempeno.routes.js |
| 7 | Pruebas de éxito y error para cada endpoint | HU-104 a 107 | RF-DES-01 a 04 | ⏳ Pendiente | test/desempeno.test.js |
