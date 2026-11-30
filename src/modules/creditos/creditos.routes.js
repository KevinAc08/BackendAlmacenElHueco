import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.middleware.js';
import * as controller from './creditos.controller.js';

const router = Router();
router.use(requireAuth);

router.post('/creditos', controller.createCredit);
router.get('/creditos', controller.listCredits);
router.get('/creditos/por-vencer', controller.expiring);
router.post('/creditos/:id/recordatorio', controller.reminder);
router.get('/creditos/:id', controller.creditDetail);
router.patch('/creditos/:id/estado', controller.changeCreditState);
router.patch('/creditos/:id/anulacion', controller.cancelCredit);
router.get('/clientes/me/creditos', controller.myCredits);
router.post('/pedidos/:id/abonos', controller.createPayment);
router.post('/clientes/me/pedidos/:id/abonos', controller.createMyPayment);
router.patch('/abonos/:id/verificacion', controller.verifyPayment);
router.get('/abonos', controller.listPayments);
router.get('/clientes/me/abonos', controller.myPayments);
router.get('/abonos/:id', controller.paymentDetail);
router.patch('/abonos/:id/anulacion', controller.cancelPayment);
router.get('/abonos/:id/pdf', controller.paymentPdf);

export default router;
