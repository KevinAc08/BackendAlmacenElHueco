import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.nombre || !body.apellido || !body.documento || !body.correo || !body.id_rol || !body.contrasena) throw fail(422, 'VALIDATION_ERROR', 'Campos obligatorios faltantes');
  const [result] = await query(
    `INSERT INTO usuarios (nombre, apellido, tipo_documento, documento, correo, celular, direccion, ciudad, id_rol, contrasena_hash, estado, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'activo', NOW())`,
    [body.nombre, body.apellido, body.tipo_documento, body.documento, body.correo, body.celular, body.direccion, body.ciudad, body.id_rol, body.contrasena]
  );
  const [rows] = await query('SELECT id_usuario, nombre, apellido, correo, id_rol, estado FROM usuarios WHERE id_usuario = ?', [result.insertId]);
  return rows[0];
}

export async function listar(query) {
  let sql = `SELECT u.*, r.nombre_rol FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol WHERE 1=1`;
  const params = [];
  if (query.rol) { sql += ` AND u.id_rol = ?`; params.push(query.rol); }
  if (query.estado) { sql += ` AND u.estado = ?`; params.push(query.estado); }
  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query(
    `SELECT u.*, r.nombre_rol FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol WHERE u.nombre LIKE ? OR u.documento LIKE ? OR u.correo LIKE ?`,
    [`%${q}%`, `%${q}%`, `%${q}%`]
  );
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT id_usuario, nombre, apellido, documento, correo, id_rol, estado FROM usuarios WHERE id_usuario = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Usuario no encontrado');
  return rows[0];
}

export async function actualizar(id, body) {
  await query('UPDATE usuarios SET nombre = ?, apellido = ?, correo = ?, celular = ?, direccion = ?, id_rol = ?, updated_at = NOW() WHERE id_usuario = ?', [body.nombre, body.apellido, body.correo, body.celular, body.direccion, body.id_rol, id]);
  return detalle(id);
}

export async function cambiarEstado(id, estado) {
  if (!['activo', 'inactivo'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  await query('UPDATE usuarios SET estado = ?, updated_at = NOW() WHERE id_usuario = ?', [estado, id]);
  return detalle(id);
}

export async function eliminar(id) {
  const [rows] = await query('SELECT COUNT(*) AS cnt FROM pedidos WHERE id_cliente = ? UNION ALL SELECT COUNT(*) FROM ventas WHERE id_cliente = ?', [id, id]);
  if (rows.some(r => r.cnt > 0)) throw fail(409, 'INVALID_STATE', 'Usuario con dependencias');
  await query('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
  return { eliminado: true };
}

export async function miPerfil(id) {
  return detalle(id);
}

export async function editarPerfil(id, body) {
  const permitidos = ['nombre', 'apellido', 'correo', 'celular', 'direccion', 'contrasena'];
  const sets = [];
  const vals = [];
  for (const k of permitidos) {
    if (body[k] !== undefined) { sets.push(`${k} = ?`); vals.push(body[k]); }
  }
  if (sets.length === 0) throw fail(422, 'VALIDATION_ERROR', 'No hay campos para actualizar');
  vals.push(id);
  await query(`UPDATE usuarios SET ${sets.join(', ')}, updated_at = NOW() WHERE id_usuario = ?`, vals);
  return detalle(id);
}

export async function reporte(query) {
  const [rows] = await query('SELECT r.nombre_rol, u.estado, COUNT(*) AS total FROM usuarios u JOIN roles r ON u.id_rol = r.id_rol GROUP BY r.nombre_rol, u.estado');
  return rows;
}
