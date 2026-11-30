import * as service from './roles.service.js';
import { ok } from '../../utils/responses.js';

export function crear(req, res, next) { Promise.resolve(service.crear(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
export function listar(req, res, next) { Promise.resolve(service.listar(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function buscar(req, res, next) { Promise.resolve(service.buscar(req.query.q)).then(x => ok(res, x)).catch(next); }
export function detalle(req, res, next) { Promise.resolve(service.detalle(req.params.id)).then(x => ok(res, x)).catch(next); }
export function actualizar(req, res, next) { Promise.resolve(service.actualizar(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function cambiarEstado(req, res, next) { Promise.resolve(service.cambiarEstado(req.params.id, req.body.estado)).then(x => ok(res, x)).catch(next); }
export function eliminar(req, res, next) { Promise.resolve(service.eliminar(req.params.id)).then(x => ok(res, x)).catch(next); }
export function asociarPermiso(req, res, next) { Promise.resolve(service.asociarPermiso(req.params.id, req.body.id_permiso)).then(x => ok(res, x)).catch(next); }
export function listarPermisos(req, res, next) { Promise.resolve(service.listarPermisos(req.params.id)).then(x => ok(res, x)).catch(next); }
export function removerPermiso(req, res, next) { Promise.resolve(service.removerPermiso(req.params.id, req.params.idPermiso)).then(x => ok(res, x)).catch(next); }
