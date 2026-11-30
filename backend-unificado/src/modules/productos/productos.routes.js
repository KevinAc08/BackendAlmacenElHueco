import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware.js';
import * as controller from './productos.controller.js';

const router = Router();
router.use(authenticateToken);

router.post('/', controller.crear);
router.post('/:id/imagenes', controller.subirImagen);
router.put('/:id', controller.actualizar);
router.patch('/:id/estado', controller.cambiarEstado);
router.get('/sin-ventas', controller.sinVentas);
router.get('/', controller.listar);
router.get('/buscar', controller.buscar);
router.get('/:id', controller.detalle);
router.get('/:id/comportamiento', controller.comportamiento);
router.delete('/:id', controller.eliminar);
router.get('/existencias-bajas', controller.existenciasBajas);
router.post('/:id/ajustes', controller.ajustarExistencia);
router.get('/:id/movimientos', controller.movimientos);
router.get('/catalogo', controller.catalogo);

export default router;
