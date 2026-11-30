import * as service from './ventas.service.js';
import { ok } from '../../utils/responses.js';

export function create(req, res, next) { Promise.resolve(service.create(req.body, req.user)).then(x => ok(res, x, {}, 201)).catch(next); }
export function confirm(req, res, next) { Promise.resolve(service.confirm(req.params.id)).then(x => ok(res, x)).catch(next); }
export function addProduct(req, res, next) { Promise.resolve(service.addProduct(req.params.id, req.body)).then(x => ok(res, x)).catch(next); }
export function removeProduct(req, res, next) { Promise.resolve(service.removeProduct(req.params.id, req.params.idProducto)).then(x => ok(res, x)).catch(next); }
export function list(req, res, next) { Promise.resolve(service.list(req.query)).then(x => ok(res, x.data, x.meta)).catch(next); }
export function report(req, res, next) { Promise.resolve(service.report(req.query)).then(x => {
  if (req.query.formato === 'xlsx') {
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="ventas.xlsx"');
  } else {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="ventas.pdf"');
  }
  res.send(x);
}).catch(next); }
export function cancel(req, res, next) { Promise.resolve(service.cancel(req.params.id, req.body.motivo)).then(x => ok(res, x)).catch(next); }
export function pdf(req, res, next) { Promise.resolve(service.pdf(req.params.id)).then(x => { res.setHeader('Content-Type', 'application/pdf'); res.setHeader('Content-Disposition', `attachment; filename="venta-${req.params.id}.pdf"`); res.send(x); }).catch(next); }
export function detail(req, res, next) { Promise.resolve(service.detail(req.params.id)).then(x => ok(res, x)).catch(next); }
export function invoicePedido(req, res, next) { Promise.resolve(service.invoicePedido(req.params.id, req.user)).then(x => ok(res, x, {}, 201)).catch(next); }
