export function notFound(req, res) {
  res.status(404).json({
    ok: false,
    data: null,
    meta: {},
    error: {
      code: 'NOT_FOUND',
      message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
      details: null
    }
  });
}

export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  res.status(status).json({
    ok: false,
    data: null,
    meta: {},
    error: {
      code: error.code || 'INTERNAL_ERROR',
      message: status === 500 ? 'Error interno del servidor' : error.message,
      details: error.details || null
    }
  });
}
