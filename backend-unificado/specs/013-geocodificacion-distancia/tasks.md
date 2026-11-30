# Tasks — Spec 013: Geocodificación y distancia de entrega (API externa)

| # | Tarea | HU | RF | Estado | Notas |
|---|-------|----|----|--------|-------|
| 1 | Crear tablas geocodificacion_cache, zonas_entrega, envios en schema.sql | HU-GEO-01 | RF-GEO-01 | ✅ Completado | database/schema.sql |
| 2 | Implementar cliente Nominatim (búsqueda e inversa) | HU-GEO-01, HU-GEO-02 | RF-GEO-01, RF-GEO-02 | ✅ Completado | src/utils/geocodificacion.js |
| 3 | Implementar cliente OpenRouteService (distancia/ruta) | HU-GEO-03 | RF-GEO-03 | ✅ Completado | src/utils/geocodificacion.js |
| 4 | Implementar cálculo de costo de envío (COP) | HU-GEO-04 | RF-GEO-04 | ✅ Completado | src/utils/geocodificacion.js |
| 5 | Implementar caché en memoria con TTL | HU-GEO-05 | RF-GEO-05 | ✅ Completado | src/utils/geocodificacion.js |
| 6 | Implementar manejo de errores 502/503/504 y timeout 10s | HU-GEO-06 | RF-GEO-06 | ✅ Completado | src/utils/geocodificacion.js |
| 7 | Implementar rutas de la API (geocodificacion/entrega) | HU-GEO-01 a 06 | RF-GEO-01 a 06 | ✅ Completado | src/modules/geocodificacion/ |
| 8 | Agregar variables de entorno a .env.example | HU-GEO-01 a 06 | RF-GEO-01 a 06 | ✅ Completado | .env.example |
| 9 | Pruebas de éxito y error (422, 502, caché) | HU-GEO-01 a 06 | RF-GEO-01 a 06 | ⏳ Parcial | test/api.test.js (básico) |
| 10 | Probar en vivo con clave real de OpenRouteService | HU-GEO-03, HU-GEO-04 | RF-GEO-03, RF-GEO-04 | ⏳ Pendiente | Requiere API key real |
