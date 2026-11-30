import * as service from './pedidos.service.js';
import { ok } from '../../utils/responses.js';

export function create(req, res, next) {
  Promise.resolve(service.create(req.body, req.user))
    .then(x => ok(res, x, {}, 201))
    .catch(next);
}
export function createForMe(req, res, next) {
  Promise.resolve(service.create({ ...req.body, id_cliente: req.user.id }, req.user))
    .then(x => ok(res, x, {}, 201))
    .catch(next);
}
export function addProduct(req, res, next) {
  Promise.resolve(service.addProduct(req.params.id, req.body))
    .then(x => ok(res, x))
    .catch(next);
}
export function removeProduct(req, res, next) {
  Promise.resolve(service.removeProduct(req.params.id, req.params.idProducto))
    .then(x => ok(res, x))
    .catch(next);
}
export function changeState(req, res, next) {
  Promise.resolve(service.changeState(req.params.id, req.body.estado))
    .then(x => ok(res, x))
    .catch(next);
}
export function list(req, res, next) {
  Promise.resolve(service.list(req.query, req.user))
    .then(x => ok(res, x.data, x.meta))
    .catch(next);
}
export function listMine(req, res, next) {
  Promise.resolve(service.list({ ...req.query, id_cliente: req.user.id }, req.user))
    .then(x => ok(res, x.data, x.meta))
    .catch(next);
}
export function detail(req, res, next) {
  Promise.resolve(service.detail(req.params.id))
    .then(x => ok(res, x))
    .catch(next);
}
export function cancel(req, res, next) {
  Promise.resolve(service.cancel(req.params.id, req.body.motivo))
    .then(x => ok(res, x))
    .catch(next);
}
export function pdf(req, res, next) {
  Promise.resolve(service.pdf(req.params.id))
    .then(x => {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="pedido-${req.params.id}.pdf"`);
      res.send(x);
    })
    .catch(next);
}
export function expiring(req, res, next) {
  Promise.resolve(service.expiring(req.query.horas))
    .then(x => ok(res, x))
    .catch(next);
}
export function ship(req, res, next) {
  Promise.resolve(service.ship(req.params.id, req.body))
    .then(x => ok(res, x))
    .catch(next);
}
export function report(req, res, next) {
  Promise.resolve(service.report(req.query))
    .then(x => {
      if (req.query.formato === 'pdf') {
        res.setHeader('Content-Type', 'application/pdf');
        res.send(x);
      } else {
        res.setHeader('Content-Type', 'text/csv');
        res.send(x);
      }
    })
    .catch(next);
}
