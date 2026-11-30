import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.middleware.js';
import * as controller from './pedidos.controller.js';

const router = Router();
router.use(requireAuth);

router.post('/pedidos', controller.create);
router.post('/clientes/me/pedidos', controller.createForMe);
router.post('/pedidos/:id/productos', controller.addProduct);
router.delete('/pedidos/:id/productos/:idProducto', controller.removeProduct);
router.patch('/pedidos/:id/estado', controller.changeState);
router.get('/pedidos', controller.list);
router.get('/clientes/me/pedidos', controller.listMine);
router.get('/pedidos/por-vencer', controller.expiring);
router.get('/pedidos/:id', controller.detail);
router.patch('/pedidos/:id/anulacion', controller.cancel);
router.get('/pedidos/:id/pdf', controller.pdf);
router.patch('/pedidos/:id/envio', controller.ship);
router.get('/reportes/pedidos', controller.report);

export default router;
