import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware.js';
import * as controller from './geocodificacion.controller.js';

const router = Router();
router.use(authenticateToken);

/**
 * Spec 013 — Geocodificación y distancia de entrega (API externa: Nominatim + OpenRouteService)
 * Todas las rutas requieren autenticación JWT.
 */
router.get('/geocodificacion/buscar', controller.buscarDireccion);
router.get('/geocodificacion/inversa', controller.geocodificacionInversa);
router.get('/entrega/distancia', controller.calcularDistancia);
router.get('/entrega/costo', controller.calcularCostoEnvio);
router.delete('/geocodificacion/cache', controller.limpiarCache);

export default router;
