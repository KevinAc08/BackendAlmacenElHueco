import * as service from './compras.service.js';
import { ok } from '../../utils/responses.js';

export function crear(req, res, next) { Promise.resolve(service.crear(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
export function listar(req, res, next) { Promise.resolve(service.listar(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function buscar(req, res, next) { Promise.resolve(service.buscar(req.query.q)).then(x => ok(res, x)).catch(next); }
export function detalle(req, res, next) { Promise.resolve(service.detalle(req.params.id)).then(x => ok(res, x)).catch(next); }
export function anular(req, res, next) { Promise.resolve(service.anular(req.params.id, req.body.motivo)).then(x => ok(res, x)).catch(next); }
export function pdf(req, res, next) { Promise.resolve(service.pdf(req.params.id)).then(x => { res.setHeader('Content-Type', 'application/pdf'); res.send(x); }).catch(next); }
export function reportePeriodo(req, res, next) { Promise.resolve(service.reportePeriodo(req.query)).then(x => { res.setHeader('Content-Type', 'application/pdf'); res.send(x); }).catch(next); }
