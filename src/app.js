import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pedidosRoutes from './modules/pedidos/pedidos.routes.js';
import creditosRoutes from './modules/creditos/creditos.routes.js';
import ventasRoutes from './modules/ventas/ventas.routes.js';
import { notFound, errorHandler } from './middlewares/error.middleware.js';

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => {
    res.json({ ok: true, data: { status: 'ok' }, meta: {}, error: null });
  });

  app.use('/api/v1', pedidosRoutes);
  app.use('/api/v1', creditosRoutes);
  app.use('/api/v1', ventasRoutes);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
