import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.nit || !body.razon_social || !body.acepta_tratamiento_datos) throw fail(422, 'VALIDATION_ERROR', 'NIT, razón social y acepta_tratamiento_datos son obligatorios');
  const [result] = await query(
    `INSERT INTO proveedores (nit, razon_social, regimen, ciudad, ubicacion, direccion, contacto_nombre, contacto_documento, correo, telefono, acepta_tratamiento_datos, estado, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'activo', NOW())`,
    [body.nit, body.razon_social, body.regimen, body.ciudad, body.ubicacion, body.direccion, body.contacto_nombre, body.contacto_documento, body.correo, body.telefono, body.acepta_tratamiento_datos]
  );
  const [rows] = await query('SELECT * FROM proveedores WHERE id_proveedor = ?', [result.insertId]);
  return rows[0];
}

export async function listar(query) {
  let sql = `SELECT * FROM proveedores WHERE 1=1`;
  const params = [];
  if (query.estado) { sql += ` AND estado = ?`; params.push(query.estado); }
  sql += ` ORDER BY razon_social ASC`;
  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query(
    `SELECT * FROM proveedores WHERE razon_social LIKE ? OR nit LIKE ? OR correo LIKE ?`,
    [`%${q}%`, `%${q}%`, `%${q}%`]
  );
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT * FROM proveedores WHERE id_proveedor = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Proveedor no encontrado');
  return rows[0];
}

export async function actualizar(id, body) {
  await query('UPDATE proveedores SET razon_social = ?, telefono = ?, direccion = ?, updated_at = NOW() WHERE id_proveedor = ?', [body.razon_social, body.telefono, body.direccion, id]);
  const [rows] = await query('SELECT * FROM proveedores WHERE id_proveedor = ?', [id]);
  return rows[0];
}

export async function cambiarEstado(id, estado) {
  if (!['activo', 'inactivo'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  await query('UPDATE proveedores SET estado = ?, updated_at = NOW() WHERE id_proveedor = ?', [estado, id]);
  const [rows] = await query('SELECT * FROM proveedores WHERE id_proveedor = ?', [id]);
  return rows[0];
}

export async function eliminar(id) {
  const [rows] = await query('SELECT COUNT(*) AS cnt FROM compras WHERE id_proveedor = ?', [id]);
  if (rows[0].cnt > 0) throw fail(409, 'INVALID_STATE', 'Proveedor con compras asociadas');
  await query('DELETE FROM proveedores WHERE id_proveedor = ?', [id]);
  return { eliminado: true };
}
