import {
  buscarDireccion as nb,
  geocodificacionInversa as ni,
  calcularDistancia as cd,
  calcularCostoEnvio as ce,
  limpiarCache as lc
} from '../../utils/geocodificacion.js';
import { fail } from '../../utils/responses.js';

export async function buscarDireccion(q, limit = 10) {
  if (!q) throw fail(422, 'VALIDATION_ERROR', 'El parámetro q es obligatorio');
  return nb(q, Number(limit));
}

export async function geocodificacionInversa(lat, lon) {
  if (!lat || !lon) throw fail(422, 'VALIDATION_ERROR', 'lat y lon son obligatorios');
  return ni(Number(lat), Number(lon));
}

export async function calcularDistancia(origen, destino, perfil = 'driving-car') {
  if (!origen || !destino) throw fail(422, 'VALIDATION_ERROR', 'origen y destino son obligatorios');
  return cd(origen, destino, perfil);
}

export async function calcularCostoEnvio(origen, destino) {
  if (!origen || !destino) throw fail(422, 'VALIDATION_ERROR', 'origen y destino son obligatorios');
  return ce(origen, destino);
}

export async function limpiarCache() {
  lc();
  return { ok: true };
}
