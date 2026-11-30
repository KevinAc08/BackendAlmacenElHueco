import * as service from './creditos.service.js';
import { ok } from '../../utils/responses.js';

export function createCredit(req, res, next) { Promise.resolve(service.createCredit(req.body)).then(x => ok(res, x, {}, 201)).catch(next); }
export function listCredits(req, res, next) { Promise.resolve(service.listCredits(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function creditDetail(req, res, next) { Promise.resolve(service.creditDetail(req.params.id)).then(x => ok(res, x)).catch(next); }
export function changeCreditState(req, res, next) { Promise.resolve(service.changeCreditState(req.params.id, req.body.estado)).then(x => ok(res, x)).catch(next); }
export function cancelCredit(req, res, next) { Promise.resolve(service.cancelCredit(req.params.id, req.body.motivo)).then(x => ok(res, x)).catch(next); }
export function myCredits(req, res, next) { Promise.resolve(service.listCredits({ ...req.query, id_cliente: req.user.id })).then(x => ok(res, x.data, x.meta)).catch(next); }
export function createPayment(req, res, next) { Promise.resolve(service.createPayment(req.params.id, req.body, 'pagado')).then(x => ok(res, x, {}, 201)).catch(next); }
export function createMyPayment(req, res, next) { Promise.resolve(service.createPayment(req.params.id, req.body, 'pendiente')).then(x => ok(res, x, {}, 201)).catch(next); }
export function verifyPayment(req, res, next) { Promise.resolve(service.verifyPayment(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function listPayments(req, res, next) { Promise.resolve(service.listPayments(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function myPayments(req, res, next) { Promise.resolve(service.listPayments({ ...req.query, id_cliente: req.user.id })).then(x => ok(res, x.data, x.meta)).catch(next); }
export function paymentDetail(req, res, next) { Promise.resolve(service.paymentDetail(req.params.id)).then(x => ok(res, x)).catch(next); }
export function cancelPayment(req, res, next) { Promise.resolve(service.cancelPayment(req.params.id, req.body.motivo)).then(x => ok(res, x)).catch(next); }
export function paymentPdf(req, res, next) { Promise.resolve(service.paymentPdf(req.params.id)).then(x => { res.setHeader('Content-Type', 'application/pdf'); res.send(x); }).catch(next); }
export function expiring(req, res, next) { Promise.resolve(service.expiring(req.query.dias)).then(x => ok(res, x)).catch(next); }
export function reminder(req, res, next) { Promise.resolve(service.reminder(req.params.id)).then(x => ok(res, x)).catch(next); }
