import jwt from 'jsonwebtoken';

export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      ok: false,
      data: null,
      meta: {},
      error: { code: 'TOKEN_REQUIRED', message: 'Token de acceso requerido', details: null }
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'dev-secret', (err, user) => {
    if (err) {
      return res.status(403).json({
        ok: false,
        data: null,
        meta: {},
        error: { code: 'TOKEN_INVALID', message: 'Token inválido o expirado', details: null }
      });
    }
    req.user = user;
    next();
  });
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        ok: false,
        data: null,
        meta: {},
        error: { code: 'INSUFFICIENT_ROLE', message: 'Rol no autorizado', details: null }
      });
    }
    next();
  };
}

export function requirePermission(permission) {
  return (req, res, next) => {
    const permisos = req.user.permisos || [];
    if (!permisos.includes(permission)) {
      return res.status(403).json({
        ok: false,
        data: null,
        meta: {},
        error: { code: 'INSUFFICIENT_PERMISSION', message: `Permiso requerido: ${permission}`, details: null }
      });
    }
    next();
  };
}
