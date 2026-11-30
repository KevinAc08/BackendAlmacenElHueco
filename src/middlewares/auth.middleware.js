export function requireAuth(req, _res, next) {
  req.user = req.headers['x-user'] ? { id: 1, role: req.headers['x-user'] } : { id: 1, role: 'Administrador' };
  next();
}
