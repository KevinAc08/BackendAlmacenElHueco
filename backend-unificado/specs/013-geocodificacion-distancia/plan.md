# Plan — Spec 013: Geocodificación y distancia de entrega (API externa)

## Objetivo
Geocodificar direcciones de entrega, calcular distancias y tiempos estimados, y estimar costos de envío usando APIs externas (Nominatim + OpenRouteService).

## Historias de usuario cubiertas (inferidas de la ficha del proyecto)
- HU-GEO-01 — Buscar dirección por texto (Nominatim) (RF-GEO-01)
- HU-GEO-02 — Geocodificación inversa (coordenadas → dirección) (RF-GEO-02)
- HU-GEO-03 — Calcular distancia y tiempo entre puntos (OpenRouteService) (RF-GEO-03)
- HU-GEO-04 — Calcular costo de envío basado en distancia (RF-GEO-04)
- HU-GEO-05 — Caché de respuestas de API externa (RF-GEO-05)
- HU-GEO-06 — Manejo de errores 502/503/504 de APIs externas (RF-GEO-06)

## Reglas de negocio (RN)
- RN-GEO-01: Costo mínimo de envío $5.000 COP.
- RN-GEO-02: Tarifa por km configurable (ENVIO_COSTO_POR_KM, default $2.500 COP).
- RN-GEO-03: Caché en memoria con TTL configurable (GEO_CACHE_TTL_SECONDS, default 3600s).
- RN-GEO-04: Timeout de 10s en peticiones externas; error ≥500 → 502 EXTERNAL_API_ERROR.
- RN-GEO-05: Parámetro q obligatorio en búsqueda; de lo contrario 422.

## Endpoints API REST sugerida
| Método | Ruta | API externa |
|--------|------|-------------|
| GET | /api/v1/geocodificacion/buscar?q= | Nominatim |
| GET | /api/v1/geocodificacion/inversa?lat=&lon= | Nominatim |
| GET | /api/v1/entrega/distancia?lon_origen=&lat_origen=&lon_destino=&lat_destino= | OpenRouteService |
| GET | /api/v1/entrega/costo?lon_origen=&lat_origen=&lon_destino=&lat_destino= | OpenRouteService + cálculo |
| DELETE | /api/v1/geocodificacion/cache | Local (limpiar caché) |

## Variables de entorno
| Variable | Valor ejemplo |
|----------|---------------|
| NOMINATIM_BASE_URL | https://nominatim.openstreetmap.org |
| OPENROUTESERVICE_BASE_URL | https://api.openrouteservice.org |
| OPENROUTESERVICE_API_KEY | tu-api-key (obligatoria) |
| GEO_CACHE_TTL_SECONDS | 3600 |
| ENVIO_COSTO_POR_KM | 2500 |

## Trazabilidad
- Spec: specs/013-geocodificacion-distancia/spec.md
- Implementación: src/modules/geocodificacion/, src/utils/geocodificacion.js
- Pruebas: test/api.test.js (escenarios de validación 422)
