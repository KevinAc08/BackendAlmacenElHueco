import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.tipo || !body.correo) throw fail(422, 'VALIDATION_ERROR', 'Tipo y correo obligatorios');
  const [result] = await query(
    `INSERT INTO clientes (tipo, nit, razon_social, nombre_contacto, documento, correo, telefono, direccion, ciudad, id_vendedor, estado, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'activo', NOW())`,
    [body.tipo, body.nit, body.razon_social, body.nombre_contacto, body.documento, body.correo, body.telefono, body.direccion, body.ciudad, body.id_vendedor]
  );
  const [rows] = await query('SELECT * FROM clientes WHERE id_cliente = ?', [result.insertId]);
  return rows[0];
}

export async function listar(query) {
  let sql = `SELECT * FROM clientes WHERE 1=1`;
  const params = [];
  if (query.tipo) { sql += ` AND tipo = ?`; params.push(query.tipo); }
  if (query.estado) { sql += ` AND estado = ?`; params.push(query.estado); }
  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query(
    `SELECT * FROM clientes WHERE nombre_contacto LIKE ? OR documento LIKE ? OR correo LIKE ?`,
    [`%${q}%`, `%${q}%`, `%${q}%`]
  );
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT * FROM clientes WHERE id_cliente = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Cliente no encontrado');
  return rows[0];
}

export async function actualizar(id, body) {
  await query('UPDATE clientes SET telefono = ?, direccion = ?, ciudad = ?, updated_at = NOW() WHERE id_cliente = ?', [body.telefono, body.direccion, body.ciudad, id]);
  const [rows] = await query('SELECT * FROM clientes WHERE id_cliente = ?', [id]);
  return rows[0];
}

export async function cambiarEstado(id, estado) {
  if (!['activo', 'inactivo'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  await query('UPDATE clientes SET estado = ?, updated_at = NOW() WHERE id_cliente = ?', [estado, id]);
  const [rows] = await query('SELECT * FROM clientes WHERE id_cliente = ?', [id]);
  return rows[0];
}

export async function eliminar(id) {
  const [rows] = await query('SELECT COUNT(*) AS cnt FROM pedidos WHERE id_cliente = ?', [id]);
  if (rows[0].cnt > 0) throw fail(409, 'INVALID_STATE', 'Cliente con pedidos asociados');
  await query('DELETE FROM clientes WHERE id_cliente = ?', [id]);
  return { eliminado: true };
}
