import * as service from './acceso.service.js';
import { ok } from '../../utils/responses.js';

export function login(req, res, next) { Promise.resolve(service.login(req.body)).then(x => ok(res, x)).catch(next); }
export function logout(req, res, next) { Promise.resolve(service.logout(req.body)).then(x => ok(res, x)).catch(next); }
export function recuperar(req, res, next) { Promise.resolve(service.recuperar(req.body.correo)).then(x => ok(res, x)).catch(next); }
export function restablecer(req, res, next) { Promise.resolve(service.restablecer(req.body)).then(x => ok(res, x)).catch(next); }
export function registro(req, res, next) { Promise.resolve(service.registro(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
