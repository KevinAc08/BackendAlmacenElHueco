import { Router } from 'express';
import { authenticateToken, requireRole } from '../../middlewares/auth.middleware.js';
import * as controller from './desempeno.controller.js';

const router = Router();
router.use(authenticateToken);

router.get('/indicadores/ventas-comparativo', requireRole('Administrador'), controller.ventasComparativo);
router.get('/indicadores/pareto-productos', requireRole('Administrador'), controller.paretoProductos);
router.get('/indicadores/ventas-categoria', requireRole('Administrador'), controller.ventasCategoria);
router.get('/indicadores/compras-ganancias', requireRole('Administrador'), controller.comprasGanancias);

export default router;
