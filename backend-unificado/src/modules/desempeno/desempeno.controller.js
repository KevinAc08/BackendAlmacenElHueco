import * as service from './desempeno.service.js';
import { ok } from '../../utils/responses.js';

export function ventasComparativo(req, res, next) { Promise.resolve(service.ventasComparativo(req.query)).then(x => ok(res, x)).catch(next); }
export function paretoProductos(req, res, next) { Promise.resolve(service.paretoProductos(req.query)).then(x => ok(res, x)).catch(next); }
export function ventasCategoria(req, res, next) { Promise.resolve(service.ventasCategoria(req.query)).then(x => ok(res, x)).catch(next); }
export function comprasGanancias(req, res, next) { Promise.resolve(service.comprasGanancias(req.query)).then(x => ok(res, x)).catch(next); }
