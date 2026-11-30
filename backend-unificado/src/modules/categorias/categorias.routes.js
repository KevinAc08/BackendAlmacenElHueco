import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware.js';
import * as controller from './categorias.controller.js';

const router = Router();
router.use(authenticateToken);

router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/buscar', controller.buscar);
router.get('/:id', controller.detalle);
router.patch('/:id', controller.actualizar);
router.put('/:id', controller.actualizar);
router.get('/:id/historial', controller.historial);
router.post('/:id/historial/:historyId/restauracion', controller.restaurar);
router.delete('/:id', controller.eliminar);
router.patch('/:id/estado', controller.cambiarEstado);

export default router;
