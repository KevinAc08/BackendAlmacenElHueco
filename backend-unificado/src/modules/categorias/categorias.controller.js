import * as service from './categorias.service.js';
import { ok } from '../../utils/responses.js';

export function crear(req, res, next) { Promise.resolve(service.crear(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
export function listar(req, res, next) { Promise.resolve(service.listar(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function buscar(req, res, next) { Promise.resolve(service.buscar(req.query.q)).then(x => ok(res, x)).catch(next); }
export function detalle(req, res, next) { Promise.resolve(service.detalle(req.params.id)).then(x => ok(res, x)).catch(next); }
export function actualizar(req, res, next) { Promise.resolve(service.actualizar(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function historial(req, res, next) { Promise.resolve(service.historial(req.params.id)).then(x => ok(res, x)).catch(next); }
export function restaurar(req, res, next) { Promise.resolve(service.restaurar(req.params.id, req.params.historyId)).then(x => ok(res, x)).catch(next); }
export function eliminar(req, res, next) { Promise.resolve(service.eliminar(req.params.id)).then(x => ok(res, x)).catch(next); }
export function cambiarEstado(req, res, next) { Promise.resolve(service.cambiarEstado(req.params.id, req.body.estado)).then(x => ok(res, x)).catch(next); }
