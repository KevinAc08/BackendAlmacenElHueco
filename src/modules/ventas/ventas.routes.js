import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.middleware.js';
import * as controller from './ventas.controller.js';

const router = Router();
router.use(requireAuth);

router.post('/ventas', controller.create);
router.patch('/ventas/:id/confirmacion', controller.confirm);
router.post('/ventas/:id/productos', controller.addProduct);
router.delete('/ventas/:id/productos/:idProducto', controller.removeProduct);
router.get('/ventas', controller.list);
router.get('/reportes/ventas', controller.report);
router.patch('/ventas/:id/anulacion', controller.cancel);
router.get('/ventas/:id/comprobante.pdf', controller.pdf);
router.get('/ventas/:id', controller.detail);
router.post('/pedidos/:id/venta', controller.invoicePedido);

export default router;
