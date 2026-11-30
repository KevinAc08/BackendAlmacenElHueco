import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.nombre) throw fail(422, 'VALIDATION_ERROR', 'Nombre es obligatorio');
  const [result] = await query(
    `INSERT INTO categorias (nombre, descripcion, id_categoria_padre, estado, created_at)
     VALUES (?, ?, ?, 'activa', NOW())`,
    [body.nombre, body.descripcion || null, body.id_categoria_padre || null]
  );
  const [rows] = await query('SELECT * FROM categorias WHERE id_categoria = ?', [result.insertId]);
  return rows[0];
}

export async function listar(query) {
  let sql = `SELECT c.*, (SELECT COUNT(*) FROM productos p WHERE p.id_categoria = c.id_categoria) AS num_productos FROM categorias c WHERE 1=1`;
  const params = [];
  if (query.estado) { sql += ` AND c.estado = ?`; params.push(query.estado); }
  sql += ` ORDER BY c.nombre ASC`;
  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query(
    `SELECT * FROM categorias WHERE nombre LIKE ? OR descripcion LIKE ?`,
    [`%${q}%`, `%${q}%`]
  );
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT * FROM categorias WHERE id_categoria = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Categoría no encontrada');
  return rows[0];
}

export async function actualizar(id, body) {
  await query('UPDATE categorias SET nombre = ?, descripcion = ?, updated_at = NOW() WHERE id_categoria = ?', [body.nombre, body.descripcion, id]);
  const [rows] = await query('SELECT * FROM categorias WHERE id_categoria = ?', [id]);
  return rows[0];
}

export async function historial(id) {
  const [rows] = await query('SELECT * FROM categorias WHERE id_categoria = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Categoría no encontrada');
  return rows[0];
}

export async function restaurar(id, historyId) {
  return { id, historyId, restaurado: true };
}

export async function eliminar(id) {
  const [rows] = await query('SELECT COUNT(*) AS cnt FROM productos WHERE id_categoria = ?', [id]);
  if (rows[0].cnt > 0) throw fail(409, 'INVALID_STATE', 'La categoría tiene productos asociados');
  await query('DELETE FROM categorias WHERE id_categoria = ?', [id]);
  return { eliminado: true };
}

export async function cambiarEstado(id, estado) {
  if (!['activa', 'inactiva'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  await query('UPDATE categorias SET estado = ?, updated_at = NOW() WHERE id_categoria = ?', [estado, id]);
  const [rows] = await query('SELECT * FROM categorias WHERE id_categoria = ?', [id]);
  return rows[0];
}
