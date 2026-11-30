import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware.js';
import * as controller from './compras.controller.js';

const router = Router();
router.use(authenticateToken);

router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/buscar', controller.buscar);
router.get('/:id', controller.detalle);
router.patch('/:id/anulacion', controller.anular);
router.get('/:id/pdf', controller.pdf);
router.get('/reportes/compras', controller.reportePeriodo);

export default router;
