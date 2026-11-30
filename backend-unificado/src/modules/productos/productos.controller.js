import * as service from './productos.service.js';
import { ok } from '../../utils/responses.js';

export function crear(req, res, next) { Promise.resolve(service.crear(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
export function subirImagen(req, res, next) { Promise.resolve(service.subirImagen(req.params.id, req.file)).then(x => ok(res, x)).catch(next); }
export function actualizar(req, res, next) { Promise.resolve(service.actualizar(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function cambiarEstado(req, res, next) { Promise.resolve(service.cambiarEstado(req.params.id, req.body.estado)).then(x => ok(res, x)).catch(next); }
export function sinVentas(req, res, next) { Promise.resolve(service.sinVentas(req.query.meses)).then(x => ok(res, x)).catch(next); }
export function listar(req, res, next) { Promise.resolve(service.listar(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function buscar(req, res, next) { Promise.resolve(service.buscar(req.query.q)).then(x => ok(res, x)).catch(next); }
export function detalle(req, res, next) { Promise.resolve(service.detalle(req.params.id)).then(x => ok(res, x)).catch(next); }
export function comportamiento(req, res, next) { Promise.resolve(service.comportamiento(req.params.id, req.query.desde, req.query.hasta)).then(x => ok(res, x)).catch(next); }
export function eliminar(req, res, next) { Promise.resolve(service.eliminar(req.params.id)).then(x => ok(res, x)).catch(next); }
export function existenciasBajas(req, res, next) { Promise.resolve(service.existenciasBajas()).then(x => ok(res, x)).catch(next); }
export function ajustarExistencia(req, res, next) { Promise.resolve(service.ajustarExistencia(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function movimientos(req, res, next) { Promise.resolve(service.movimientos(req.params.id)).then(x => ok(res, x)).catch(next); }
export function catalogo(req, res, next) { Promise.resolve(service.catalogo(req.query)).then(x => ok(res, x)).catch(next); }
