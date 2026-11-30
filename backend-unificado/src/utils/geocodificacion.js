/**
 * Cliente para API externa de geocodificación y distancia de entrega.
 * Usa Nominatim (búsqueda/inversa) y OpenRouteService (distancia/ruta).
 * Incluye caché en memoria con TTL, timeout y manejo de 502/503/504.
 */

const NOMINATIM_BASE = process.env.NOMINATIM_BASE_URL || 'https://nominatim.openstreetmap.org';
const ORS_BASE = process.env.OPENROUTESERVICE_BASE_URL || 'https://api.openrouteservice.org';
const ORS_KEY = process.env.OPENROUTESERVICE_API_KEY || '';
const CACHE_TTL = Number(process.env.GEO_CACHE_TTL_SECONDS) || 3600;
const REQUEST_TIMEOUT = 10000; // 10 segundos

// Caché en memoria: clave -> { valor, expiraEn }
const cache = new Map();

function cacheGet(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiraEn) {
    cache.delete(key);
    return null;
  }
  return entry.valor;
}

function cacheSet(key, valor) {
  cache.set(key, { valor, expiraEn: Date.now() + CACHE_TTL * 1000 });
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Buscar direcciones por texto (Nominatim)
 */
export async function buscarDireccion(q, limit = 10) {
  const cacheKey = `nominatim:buscar:${encodeURIComponent(q)}:${limit}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  const url = `${NOMINATIM_BASE}/search?format=json&q=${encodeURIComponent(q)}&limit=${limit}&accept-language=es`;
  const response = await fetchWithTimeout(url);

  if (!response.ok) {
    const code = response.status === 502 || response.status === 503 || response.status === 504
      ? 'EXTERNAL_API_ERROR'
      : 'EXTERNAL_API_ERROR';
    throw Object.assign(new Error(`Nominatim respondió ${response.status}`), {
      status: response.status >= 500 ? 502 : 400,
      code,
      details: { fuente: 'nominatim', status: response.status }
    });
  }

  const data = await response.json();
  const resultado = data.map(item => ({
    lugar: item.display_name,
    lat: parseFloat(item.lat),
    lon: parseFloat(item.lon),
    tipo: item.type,
    importancia: item.importance,
    boundingbox: item.boundingbox
  }));

  cacheSet(cacheKey, resultado);
  return resultado;
}

/**
 * Geocodificación inversa (coordenadas → dirección)
 */
export async function geocodificacionInversa(lat, lon) {
  const cacheKey = `nominatim:inversa:${lat}:${lon}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  const url = `${NOMINATIM_BASE}/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=es`;
  const response = await fetchWithTimeout(url);

  if (!response.ok) {
    throw Object.assign(new Error(`Nominatim respondió ${response.status}`), {
      status: response.status >= 500 ? 502 : 400,
      code: 'EXTERNAL_API_ERROR',
      details: { fuente: 'nominatim', status: response.status }
    });
  }

  const data = await response.json();
  const resultado = {
    lugar: data.display_name,
    lat: parseFloat(data.lat),
    lon: parseFloat(data.lon),
    direccion: data.address || {},
    tipo: data.type
  };

  cacheSet(cacheKey, resultado);
  return resultado;
}

/**
 * Calcular distancia y tiempo entre dos puntos (OpenRouteService)
 * Coordenadas en formato [lon, lat]
 */
export async function calcularDistancia(origen, destino, perfil = 'driving-car') {
  if (!ORS_KEY) {
    throw Object.assign(new Error('Falta OPENROUTESERVICE_API_KEY'), {
      status: 500,
      code: 'CONFIG_ERROR',
      details: { fuente: 'openrouteservice' }
    });
  }

  const cacheKey = `ors:distancia:${origen.join(',')}:${destino.join(',')}:${perfil}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  const url = `${ORS_BASE}/v2/directions/${perfil}/json`;
  const body = {
    coordinates: [origen, destino],
    instructions: true,
    units: 'km'
  };

  const response = await fetchWithTimeout(url, {
    method: 'POST',
    headers: {
      'Authorization': ORS_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const status = response.status >= 500 ? 502 : 400;
    throw Object.assign(new Error(`OpenRouteService respondió ${response.status}`), {
      status,
      code: 'EXTERNAL_API_ERROR',
      details: { fuente: 'openrouteservice', status: response.status }
    });
  }

  const data = await response.json();
  const ruta = data.routes?.[0];
  if (!ruta) {
    throw Object.assign(new Error('No se encontró ruta entre los puntos'), {
      status: 400,
      code: 'NO_ROUTE_FOUND',
      details: { fuente: 'openrouteservice' }
    });
  }

  const resultado = {
    distancia_km: Math.round((ruta.summary.distance || 0) / 1000 * 1000) / 1000,
    tiempo_estimado_min: Math.round((ruta.summary.duration || 0) / 60),
    polyline: ruta.geometry,
    origen,
    destino
  };

  cacheSet(cacheKey, resultado);
  return resultado;
}

/**
 * Calcular costo de envío basado en distancia
 */
export async function calcularCostoEnvio(origen, destino) {
  const distancia = await calcularDistancia(origen, destino);
  const costoPorKm = Number(process.env.ENVIO_COSTO_POR_KM) || 2500;
  const costoMinimo = 5000;
  const calculado = Math.max(costoMinimo, Math.round(distancia.distancia_km * costoPorKm));

  return {
    ...distancia,
    costo_envio: calculado,
    moneda: 'COP'
  };
}

export function limpiarCache() {
  cache.clear();
}
