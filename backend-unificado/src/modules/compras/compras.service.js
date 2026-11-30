import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function crear(body) {
  if (!body.id_proveedor || !body.metodo_pago || !body.fecha_compra || !body.productos?.length) throw fail(422, 'VALIDATION_ERROR', 'Campos obligatorios faltantes');
  let total = 0;
  for (const p of body.productos) total += Number(p.costo_unitario) * Number(p.cantidad);
  const iva = Number((total * 0.19).toFixed(2));

  const [result] = await query(
    `INSERT INTO compras (codigo, id_proveedor, metodo_pago, fecha_compra, subtotal, iva, total, estado, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'registrada', NOW())`,
    [`COM-${Date.now()}`, body.id_proveedor, body.metodo_pago, body.fecha_compra, total, iva, total + iva]
  );
  const id = result.insertId;

  for (const p of body.productos) {
    await query(
      `INSERT INTO compra_detalle (id_compra, id_producto, cantidad, costo_unitario, subtotal) VALUES (?, ?, ?, ?, ?)`,
      [id, p.id_producto, p.cantidad, p.costo_unitario, Number(p.costo_unitario) * Number(p.cantidad)]
    );
    await query('UPDATE productos SET existencia = existencia + ?, costo = ? WHERE id_producto = ?', [p.cantidad, p.costo_unitario, p.id_producto]);
    await query(
      `INSERT INTO movimientos_inventario (id_producto, tipo, cantidad, motivo, fecha) VALUES (?, 'entrada', ?, 'Compra', NOW())`,
      [p.id_producto, p.cantidad]
    );
  }

  const [rows] = await query('SELECT * FROM compras WHERE id_compra = ?', [id]);
  return rows[0];
}

export async function listar(query) {
  let sql = `SELECT c.*, pr.razon_social FROM compras c JOIN proveedores pr ON c.id_proveedor = pr.id_proveedor WHERE 1=1`;
  const params = [];
  if (query.estado) { sql += ` AND c.estado = ?`; params.push(query.estado); }
  sql += ` ORDER BY c.id_compra DESC`;
  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function buscar(q) {
  if (!q) return [];
  const [rows] = await query(
    `SELECT c.*, pr.razon_social FROM compras c JOIN proveedores pr ON c.id_proveedor = pr.id_proveedor WHERE c.codigo LIKE ? OR pr.razon_social LIKE ?`,
    [`%${q}%`, `%${q}%`]
  );
  return rows;
}

export async function detalle(id) {
  const [rows] = await query('SELECT c.*, pr.razon_social FROM compras c JOIN proveedores pr ON c.id_proveedor = pr.id_proveedor WHERE c.id_compra = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Compra no encontrada');
  const [detalle] = await query('SELECT cd.*, p.nombre FROM compra_detalle cd JOIN productos p ON cd.id_producto = p.id_producto WHERE cd.id_compra = ?', [id]);
  rows[0].productos = detalle;
  return rows[0];
}

export async function anular(id, motivo) {
  const [rows] = await query('SELECT * FROM compras WHERE id_compra = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Compra no encontrada');
  if (rows[0].estado === 'anulada') throw fail(409, 'INVALID_STATE', 'La compra ya está anulada');

  await query('UPDATE compras SET estado = ?, updated_at = NOW() WHERE id_compra = ?', ['anulada', id]);
  const [detalle] = await query('SELECT * FROM compra_detalle WHERE id_compra = ?', [id]);
  for (const p of detalle) {
    await query('UPDATE productos SET existencia = GREATEST(0, existencia - ?) WHERE id_producto = ?', [p.cantidad, p.id_producto]);
  }
  const [updated] = await query('SELECT * FROM compras WHERE id_compra = ?', [id]);
  return updated[0];
}

export async function pdf(id) {
  const [rows] = await query('SELECT * FROM compras WHERE id_compra = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Compra no encontrada');
  return simplePdf(`Compra ${rows[0].codigo}`, [
    `Proveedor ID: ${rows[0].id_proveedor}`,
    `Total: ${rows[0].total}`,
    `Estado: ${rows[0].estado}`
  ]);
}

export async function reportePeriodo(query) {
  const [rows] = await query('SELECT * FROM compras WHERE estado = ? ORDER BY id_compra DESC', ['registrada']);
  return simplePdf('Reporte de compras', rows.map(r => `${r.codigo} ${r.total} ${r.estado}`));
}
