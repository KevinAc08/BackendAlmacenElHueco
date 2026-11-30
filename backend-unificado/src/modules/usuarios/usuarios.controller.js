import * as service from './usuarios.service.js';
import { ok } from '../../utils/responses.js';

export function crear(req, res, next) { Promise.resolve(service.crear(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
export function listar(req, res, next) { Promise.resolve(service.listar(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function buscar(req, res, next) { Promise.resolve(service.buscar(req.query.q)).then(x => ok(res, x)).catch(next); }
export function detalle(req, res, next) { Promise.resolve(service.detalle(req.params.id)).then(x => ok(res, x)).catch(next); }
export function actualizar(req, res, next) { Promise.resolve(service.actualizar(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function cambiarEstado(req, res, next) { Promise.resolve(service.cambiarEstado(req.params.id, req.body.estado)).then(x => ok(res, x)).catch(next); }
export function eliminar(req, res, next) { Promise.resolve(service.eliminar(req.params.id)).then(x => ok(res, x)).catch(next); }
export function miPerfil(req, res, next) { Promise.resolve(service.miPerfil(req.user.id)).then(x => ok(res, x)).catch(next); }
export function editarPerfil(req, res, next) { Promise.resolve(service.editarPerfil(req.user.id, req.body)).then(x => ok(res, x)).catch(next); }
export function reporte(req, res, next) { Promise.resolve(service.reporte(req.query)).then(x => ok(res, x)).catch(next); }
