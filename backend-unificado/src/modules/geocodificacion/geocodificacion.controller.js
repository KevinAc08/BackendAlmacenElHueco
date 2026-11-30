import { ok } from '../../utils/responses.js';
import * as service from './geocodificacion.service.js';

export function buscarDireccion(req, res, next) {
  Promise.resolve(service.buscarDireccion(req.query.q, req.query.limit))
    .then(x => ok(res, x))
    .catch(next);
}

export function geocodificacionInversa(req, res, next) {
  Promise.resolve(service.geocodificacionInversa(req.query.lat, req.query.lon))
    .then(x => ok(res, x))
    .catch(next);
}

export function calcularDistancia(req, res, next) {
  Promise.resolve(service.calcularDistancia(
    [Number(req.query.lon_origen), Number(req.query.lat_origen)],
    [Number(req.query.lon_destino), Number(req.query.lat_destino)],
    req.query.perfil || 'driving-car'
  ))
    .then(x => ok(res, x))
    .catch(next);
}

export function calcularCostoEnvio(req, res, next) {
  Promise.resolve(service.calcularCostoEnvio(
    [Number(req.query.lon_origen), Number(req.query.lat_origen)],
    [Number(req.query.lon_destino), Number(req.query.lat_destino)]
  ))
    .then(x => ok(res, x))
    .catch(next);
}

export function limpiarCache(req, res, next) {
  Promise.resolve(service.limpiarCache())
    .then(() => ok(res, { mensaje: 'Caché de geocodificación limpiada' }))
    .catch(next);
}
