import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.nombre_rol) throw fail(422, 'VALIDATION_ERROR', 'nombre_rol es obligatorio');
  const [result] = await query('INSERT INTO roles (nombre_rol, descripcion, estado, created_at) VALUES (?, ?, \'activo\', NOW())', [body.nombre_rol, body.descripcion || null]);
  const [rows] = await query('SELECT * FROM roles WHERE id_rol = ?', [result.insertId]);
  return rows[0];
}

export async function listar(query) {
  const [rows] = await query('SELECT * FROM roles ORDER BY nombre_rol ASC');
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query('SELECT * FROM roles WHERE nombre_rol LIKE ?', [`%${q}%`]);
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT * FROM roles WHERE id_rol = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Rol no encontrado');
  return rows[0];
}

export async function actualizar(id, body) {
  await query('UPDATE roles SET nombre_rol = ?, descripcion = ?, updated_at = NOW() WHERE id_rol = ?', [body.nombre_rol, body.descripcion, id]);
  const [rows] = await query('SELECT * FROM roles WHERE id_rol = ?', [id]);
  return rows[0];
}

export async function cambiarEstado(id, estado) {
  if (!['activo', 'inactivo'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  await query('UPDATE roles SET estado = ?, updated_at = NOW() WHERE id_rol = ?', [estado, id]);
  const [rows] = await query('SELECT * FROM roles WHERE id_rol = ?', [id]);
  return rows[0];
}

export async function eliminar(id) {
  const [rows] = await query('SELECT COUNT(*) AS cnt FROM usuarios WHERE id_rol = ?', [id]);
  if (rows[0].cnt > 0) throw fail(409, 'INVALID_STATE', 'Rol con usuarios asociados');
  await query('DELETE FROM roles WHERE id_rol = ?', [id]);
  return { eliminado: true };
}

export async function asociarPermiso(idRol, idPermiso) {
  await query('INSERT IGNORE INTO rol_permisos (id_rol, id_permiso) VALUES (?, ?)', [idRol, idPermiso]);
  return { asociado: true };
}

export async function listarPermisos(idRol) {
  const [rows] = await query('SELECT p.* FROM permisos p JOIN rol_permisos rp ON p.id_permiso = rp.id_permiso WHERE rp.id_rol = ?', [idRol]);
  return rows;
}

export async function removerPermiso(idRol, idPermiso) {
  await query('DELETE FROM rol_permisos WHERE id_rol = ? AND id_permiso = ?', [idRol, idPermiso]);
  return { removido: true };
}
