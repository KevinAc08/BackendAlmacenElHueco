import { Router } from 'express';
import { authenticateToken, requireRole } from '../../middlewares/auth.middleware.js';
import * as controller from './roles.controller.js';

const router = Router();
router.use(authenticateToken);

router.post('/', requireRole('Administrador'), controller.crear);
router.get('/', controller.listar);
router.get('/buscar', controller.buscar);
router.get('/:id', controller.detalle);
router.put('/:id', requireRole('Administrador'), controller.actualizar);
router.patch('/:id/estado', requireRole('Administrador'), controller.cambiarEstado);
router.delete('/:id', requireRole('Administrador'), controller.eliminar);
router.post('/:id/permisos', requireRole('Administrador'), controller.asociarPermiso);
router.get('/:id/permisos', controller.listarPermisos);
router.delete('/:id/permisos/:idPermiso', requireRole('Administrador'), controller.removerPermiso);

export default router;
