# Spec 013 — Geocodificación y distancia de entrega (API externa)

> **Módulo:** Geocodificación y entrega  
> **Código RF:** GEO  
> **Prioridad:** Alta  
> **API externa:** Nominatim (búsqueda e inversa) + OpenRouteService (distancia/ruta)  
> **Estado:** Implementada

## 1. Descripción y prioridad

Permite geocodificar direcciones de clientes y puntos de entrega, calcular distancias y tiempos estimados entre el almacén y el destino, y estimar el costo de envío en COP. Prioridad: Alta, porque el almacén necesita calcular fletes y zonas de entrega para pedidos enviados fuera de Medellín.

## 2. Actores

- Administrador: consulta distancias, configura zonas de entrega, revisa costos.
- Vendedor: calcula costo de envío para un pedido antes de confirmar.
- Sistema: consume APIs externas Nominatim y OpenRouteService.

## 3. Requerimientos funcionales

| ID | Requerimiento | Prioridad | Verificación |
|----|---------------|-----------|--------------|
| RF-GEO-01 | El sistema debe buscar direcciones por texto usando Nominatim y devolver coordenadas (lat/lon) y nombre del lugar. | Alta | Prueba funcional (API) |
| RF-GEO-02 | El sistema debe convertir coordenadas en dirección legible (geocodificación inversa) con Nominatim. | Alta | Prueba funcional (API) |
| RF-GEO-03 | El sistema debe calcular distancia en km y tiempo estimado entre dos puntos usando OpenRouteService. | Alta | Prueba funcional (API) |
| RF-GEO-04 | El sistema debe estimar el costo de envío basado en la distancia y la tarifa por km configurada. | Alta | Prueba funcional (API) |
| RF-GEO-05 | El sistema debe usar caché en memoria con TTL configurable para evitar llamadas repetidas a las APIs externas. | Media | Prueba de caché |
| RF-GEO-06 | El sistema debe manejar errores 502/503/504 cuando las APIs externas fallen o estén lentas (timeout 10s). | Alta | Prueba de error |
| RF-GEO-07 | Todas las rutas requieren autenticación JWT. | Alta | Prueba de seguridad |

## 4. Endpoints API REST sugerida

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/geocodificacion/buscar?q=...` | Buscar dirección (Nominatim) |
| GET | `/api/v1/geocodificacion/inversa?lat=&lon=` | Coordenadas a dirección (Nominatim) |
| GET | `/api/v1/entrega/distancia?lon_origen=&lat_origen=&lon_destino=&lat_destino=` | Distancia y tiempo (OpenRouteService) |
| GET | `/api/v1/entrega/costo?lon_origen=&lat_origen=&lon_destino=&lat_destino=` | Costo estimado de envío (COP) |
| DELETE | `/api/v1/geocodificacion/cache` | Limpiar caché de geocodificación |

## 5. Reglas de negocio

- **RN-GEO-01:** El costo mínimo de envío es $5.000 COP.
- **RN-GEO-02:** La tarifa por kilómetro se configura con `ENVIO_COSTO_POR_KM` (por defecto $2.500 COP/km).
- **RN-GEO-03:** Las respuestas de APIs externas se cachean por `GEO_CACHE_TTL_SECONDS` (por defecto 3600 s).
- **RN-GEO-04:** Si Nominatim o OpenRouteService responden con error ≥500 o no responden en 10s, el sistema devuelve 502 con código `EXTERNAL_API_ERROR`.
- **RN-GEO-05:** El parámetro `q` de búsqueda es obligatorio; de lo contrario 422.

## 6. Variables de entorno

| Variable | Valor ejemplo | Descripción |
|----------|---------------|-------------|
| `NOMINATIM_BASE_URL` | `https://nominatim.openstreetmap.org` | Base de Nominatim |
| `OPENROUTESERVICE_BASE_URL` | `https://api.openrouteservice.org` | Base de OpenRouteService |
| `OPENROUTESERVICE_API_KEY` | `tu-api-key` | Clave de OpenRouteService (obligatoria) |
| `GEO_CACHE_TTL_SECONDS` | `3600` | TTL de caché en segundos |
| `ENVIO_COSTO_POR_KM` | `2500` | Tarifa por km en COP |

## 7. Manejo de errores

- 422: parámetros faltantes o inválidos.
- 401: sin token JWT.
- 502: API externa caída o timeout (Nominatim / OpenRouteService).
- Sobre de respuesta uniforme: `{ ok, data, meta, error }`.

## 8. Trazabilidad

- Spec: `specs/013-geocodificacion-distancia/spec.md`
- Implementación: `src/modules/geocodificacion/`, `src/utils/geocodificacion.js`
- Pruebas: `test/api.test.js` (escenarios de éxito y error de API externa)
