import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.codigo || !body.nombre || !body.id_categoria || !body.costo) throw fail(422, 'VALIDATION_ERROR', 'Campos obligatorios faltantes');
  const precioMayorista = Number(body.costo) * 1.2;
  const precioDetal = Number(body.costo) * 1.25;
  const [result] = await query(
    `INSERT INTO productos (codigo, nombre, descripcion, id_categoria, talla, color, costo, precio_mayorista, precio_detal, existencia, stock_minimo, estado, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'activo', NOW())`,
    [body.codigo, body.nombre, body.descripcion, body.id_categoria, body.talla, body.color, body.costo, precioMayorista, precioDetal, body.stock || 0, body.stock_minimo || 0]
  );
  const [rows] = await query('SELECT * FROM productos WHERE id_producto = ?', [result.insertId]);
  return rows[0];
}

export async function listar(query) {
  let sql = `SELECT * FROM productos WHERE 1=1`;
  const params = [];
  if (query.categoria) { sql += ` AND id_categoria = ?`; params.push(query.categoria); }
  if (query.estado) { sql += ` AND estado = ?`; params.push(query.estado); }
  sql += ` ORDER BY id_producto DESC`;
  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query(
    `SELECT * FROM productos WHERE codigo LIKE ? OR nombre LIKE ?`,
    [`%${q}%`, `%${q}%`]
  );
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT * FROM productos WHERE id_producto = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Producto no encontrado');
  return rows[0];
}

export async function actualizar(id, body) {
  await query('UPDATE productos SET nombre = ?, descripcion = ?, costo = ?, updated_at = NOW() WHERE id_producto = ?', [body.nombre, body.descripcion, body.costo, id]);
  const [rows] = await query('SELECT * FROM productos WHERE id_producto = ?', [id]);
  return rows[0];
}

export async function cambiarEstado(id, estado) {
  if (!['activo', 'inactivo', 'descontinuado'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  await query('UPDATE productos SET estado = ?, updated_at = NOW() WHERE id_producto = ?', [estado, id]);
  const [rows] = await query('SELECT * FROM productos WHERE id_producto = ?', [id]);
  return rows[0];
}

export async function sinVentas(meses = '6') {
  const [rows] = await query(
    `SELECT p.* FROM productos p LEFT JOIN venta_detalle vd ON p.id_producto = vd.id_producto LEFT JOIN ventas v ON vd.id_venta = v.id_venta AND v.fecha >= DATE_SUB(NOW(), INTERVAL ? MONTH) WHERE v.id_venta IS NULL`,
    [meses]
  );
  return rows;
}

export async function eliminar(id) {
  const [rows] = await query('SELECT COUNT(*) AS cnt FROM venta_detalle WHERE id_producto = ? UNION ALL SELECT COUNT(*) FROM pedido_detalle WHERE id_producto = ? UNION ALL SELECT COUNT(*) FROM compra_detalle WHERE id_producto = ?', [id, id, id]);
  if (rows.some(r => r.cnt > 0)) throw fail(409, 'INVALID_STATE', 'Producto con transacciones asociadas');
  await query('DELETE FROM productos WHERE id_producto = ?', [id]);
  return { eliminado: true };
}

export async function existenciasBajas() {
  const [rows] = await query('SELECT * FROM productos WHERE existencia <= stock_minimo');
  return rows;
}

export async function ajustarExistencia(id, body) {
  if (!body.cantidad || !body.motivo) throw fail(422, 'VALIDATION_ERROR', 'Cantidad y motivo obligatorios');
  await query('UPDATE productos SET existencia = ?, updated_at = NOW() WHERE id_producto = ?', [body.cantidad, id]);
  await query(
    `INSERT INTO movimientos_inventario (id_producto, tipo, cantidad, motivo, created_at) VALUES (?, 'ajuste', ?, ?, NOW())`,
    [id, body.cantidad, body.motivo]
  );
  const [rows] = await query('SELECT * FROM productos WHERE id_producto = ?', [id]);
  return rows[0];
}

export async function movimientos(id) {
  const [rows] = await query('SELECT * FROM movimientos_inventario WHERE id_producto = ? ORDER BY fecha DESC', [id]);
  return rows;
}

export async function catalogo(query) {
  let sql = `SELECT * FROM productos WHERE estado = 'activo' AND existencia > 0`;
  const params = [];
  if (query.categoria) { sql += ` AND id_categoria = ?`; params.push(query.categoria); }
  if (query.talla) { sql += ` AND talla = ?`; params.push(query.talla); }
  if (query.color) { sql += ` AND color = ?`; params.push(query.color); }
  if (query.q) { sql += ` AND (nombre LIKE ? OR codigo LIKE ?)`; params.push(`%${query.q}%`, `%${query.q}%`); }
  const [rows] = await query(sql, params);
  return rows.map(p => ({ ...p, precio_venta: p.precio_detal }));
}

export async function subirImagen(id, file) {
  return { id_producto: id, imagen: file ? file.filename : null };
}

export async function comportamiento(id, desde, hasta) {
  return { id_producto: id, desde, hasta, ventas: [], movimientos: [] };
}
