import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware.js';
import * as controller from './proveedores.controller.js';

const router = Router();
router.use(authenticateToken);

router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/buscar', controller.buscar);
router.get('/:id', controller.detalle);
router.put('/:id', controller.actualizar);
router.patch('/:id/estado', controller.cambiarEstado);
router.delete('/:id', controller.eliminar);

export default router;
