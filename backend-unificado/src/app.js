import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { notFound, errorHandler } from './middlewares/error.middleware.js';

// Módulos implementados (specs 009, 010, 011)
import pedidosRoutes from './modules/pedidos/pedidos.routes.js';
import creditosRoutes from './modules/creditos/creditos.routes.js';
import ventasRoutes from './modules/ventas/ventas.routes.js';

// Spec 013 — API externa: Geocodificación y distancia de entrega
import geocodificacionRoutes from './modules/geocodificacion/geocodificacion.routes.js';

// Módulos specs 001-008, 012 (estructura creada, lógica sobre MySQL)
import rolesRoutes from './modules/roles/roles.routes.js';
import usuariosRoutes from './modules/usuarios/usuarios.routes.js';
import accesoRoutes from './modules/acceso/acceso.routes.js';
import categoriasRoutes from './modules/categorias/categorias.routes.js';
import productosRoutes from './modules/productos/productos.routes.js';
import proveedoresRoutes from './modules/proveedores/proveedores.routes.js';
import comprasRoutes from './modules/compras/compras.routes.js';
import clientesRoutes from './modules/clientes/clientes.routes.js';
import desempenoRoutes from './modules/desempeno/desempeno.routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => {
    res.json({ ok: true, data: { status: 'ok' }, meta: {}, error: null });
  });

  // Todas las rutas bajo /api/v1
  app.use('/api/v1', pedidosRoutes);
  app.use('/api/v1', creditosRoutes);
  app.use('/api/v1', ventasRoutes);
  app.use('/api/v1', geocodificacionRoutes);
  app.use('/api/v1', rolesRoutes);
  app.use('/api/v1', usuariosRoutes);
  app.use('/api/v1', accesoRoutes);
  app.use('/api/v1', categoriasRoutes);
  app.use('/api/v1', productosRoutes);
  app.use('/api/v1', proveedoresRoutes);
  app.use('/api/v1', comprasRoutes);
  app.use('/api/v1', clientesRoutes);
  app.use('/api/v1', desempenoRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
