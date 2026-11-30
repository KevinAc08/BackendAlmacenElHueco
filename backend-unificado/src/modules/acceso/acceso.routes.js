import { Router } from 'express';
import * as controller from './acceso.controller.js';

const router = Router();

router.post('/login', controller.login);
router.post('/logout', controller.logout);
router.post('/recuperar', controller.recuperar);
router.post('/restablecer', controller.restablecer);
router.post('/registro', controller.registro);

export default router;
