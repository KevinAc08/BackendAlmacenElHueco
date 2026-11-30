import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

function recalc(venta) {
  venta.subtotal = venta.productos.reduce((sum, p) => sum + Number(p.precio_unitario) * Number(p.cantidad), 0);
  venta.iva = Number((venta.subtotal * 0.19).toFixed(2));
  venta.total = venta.subtotal + venta.iva;
  return venta;
}

export async function create(body, user) {
  if (!body.id_cliente || !body.productos?.length) throw fail(422, 'VALIDATION_ERROR', 'Cliente y productos son obligatorios');
  if (!['efectivo', 'transferencia'].includes(body.metodo_pago)) throw fail(422, 'VALIDATION_ERROR', 'Método de pago inválido');

  const [result] = await query(
    `INSERT INTO ventas (codigo, id_cliente, id_vendedor, metodo_pago, fecha, subtotal, iva, total, estado, created_at)
     VALUES (?, ?, ?, ?, NOW(), 0, 0, 0, 'en_proceso', NOW())`,
    [`VEN-${Date.now()}`, body.id_cliente, user.id, body.metodo_pago]
  );
  const id = result.insertId;

  for (const p of body.productos) {
    await query(
      `INSERT INTO venta_detalle (id_venta, id_producto, cantidad, precio_unitario, costo_unitario, subtotal)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, p.id_producto, p.cantidad, p.precio_unitario, p.costo_unitario || 0, Number(p.precio_unitario) * Number(p.cantidad)]
    );
  }

  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  const [detalle] = await query('SELECT * FROM venta_detalle WHERE id_venta = ?', [id]);
  rows[0].productos = detalle;
  return recalc(rows[0]);
}

export async function confirm(id) {
  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  if (rows[0].estado !== 'en_proceso') throw fail(409, 'INVALID_STATE', 'Solo las ventas en proceso pueden confirmarse');

  await query('UPDATE ventas SET estado = ?, fecha_confirmacion = NOW(), updated_at = NOW() WHERE id_venta = ?', ['confirmada', id]);
  const [updated] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  return updated[0];
}

export async function addProduct(id, body) {
  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  const venta = rows[0];
  if (!venta) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  if (venta.estado !== 'en_proceso') throw fail(409, 'INVALID_STATE', 'Solo las ventas en proceso pueden modificarse');

  await query(
    `INSERT INTO venta_detalle (id_venta, id_producto, cantidad, precio_unitario, costo_unitario, subtotal)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, body.id_producto, body.cantidad, body.precio_unitario, body.costo_unitario || 0, Number(body.precio_unitario) * Number(body.cantidad)]
  );

  const [detalle] = await query('SELECT * FROM venta_detalle WHERE id_venta = ?', [id]);
  venta.productos = detalle;
  return recalc(venta);
}

export async function removeProduct(id, idProducto) {
  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  const venta = rows[0];
  if (!venta) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  if (venta.estado !== 'en_proceso') throw fail(409, 'INVALID_STATE', 'Solo las ventas en proceso pueden modificarse');

  await query('DELETE FROM venta_detalle WHERE id_venta = ? AND id_producto = ?', [id, idProducto]);
  const [detalle] = await query('SELECT * FROM venta_detalle WHERE id_venta = ?', [id]);
  venta.productos = detalle;
  return recalc(venta);
}

export async function list(query) {
  let sql = `SELECT v.* FROM ventas v WHERE 1=1`;
  const params = [];
  if (query.estado) { sql += ` AND v.estado = ?`; params.push(query.estado); }
  if (query.cliente) { sql += ` AND v.id_cliente LIKE ?`; params.push(`%${query.cliente}%`); }
  if (query.desde) { sql += ` AND v.fecha >= ?`; params.push(query.desde); }
  if (query.hasta) { sql += ` AND v.fecha <= ?`; params.push(query.hasta); }
  if (query.q) { sql += ` AND (v.codigo LIKE ? OR v.id_cliente LIKE ?)`; params.push(`%${query.q}%`, `%${query.q}%`); }

  const [all] = await query(sql, params);
  return paginate(all, query);
}

export async function report(query) {
  const [rows] = await query('SELECT codigo, fecha, id_cliente, total, metodo_pago, estado FROM ventas ORDER BY id_venta DESC');
  if (query.formato === 'xlsx') {
    const campos = ['codigo', 'fecha', 'id_cliente', 'total', 'metodo_pago', 'estado'];
    const header = campos.join('\t');
    const body = rows.map(r => campos.map(c => r[c] ?? '').join('\t')).join('\n');
    return Buffer.from(`${header}\n${body}`, 'utf8');
  }
  return simplePdf('Informe de ventas', rows.map(v => `${v.codigo} ${v.id_cliente} ${v.total} ${v.estado}`));
}

export async function cancel(id, motivo) {
  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  if (rows[0].estado === 'anulada') throw fail(409, 'INVALID_STATE', 'La venta ya está anulada');

  await query('UPDATE ventas SET estado = ?, motivo_anulacion = ?, fecha_anulacion = NOW(), updated_at = NOW() WHERE id_venta = ?', ['anulada', motivo || 'Anulada', id]);
  const [updated] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  return updated[0];
}

export async function pdf(id) {
  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  return simplePdf(`Venta ${rows[0].codigo}`, [
    `Cliente ID: ${rows[0].id_cliente}`,
    `Total: ${rows[0].total}`,
    `IVA: ${rows[0].iva}`,
    `Estado: ${rows[0].estado}`
  ]);
}

export async function detail(id) {
  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  const [detalle] = await query('SELECT * FROM venta_detalle WHERE id_venta = ?', [id]);
  rows[0].productos = detalle;
  return rows[0];
}

export async function invoicePedido(id, user) {
  const [pedidos] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  if (!pedidos[0]) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');

  const pedido = pedidos[0];
  if (pedido.saldo > 0 && pedido.metodo_pago !== 'credito') throw fail(409, 'PAYMENT_REQUIRED', 'El pedido tiene saldo pendiente');

  const [result] = await query(
    `INSERT INTO ventas (codigo, id_cliente, id_pedido, id_vendedor, metodo_pago, fecha, subtotal, iva, total, estado, created_at)
     VALUES (?, ?, ?, ?, ?, NOW(), 0, 0, 0, 'confirmada', NOW())`,
    [`VEN-${Date.now()}`, pedido.id_cliente, pedido.id_pedido, user.id, pedido.metodo_pago]
  );
  const ventaId = result.insertId;

  const [detalle] = await query('SELECT * FROM pedido_detalle WHERE id_pedido = ?', [id]);
  for (const p of detalle) {
    await query(
      `INSERT INTO venta_detalle (id_venta, id_producto, cantidad, precio_unitario, costo_unitario, subtotal)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [ventaId, p.id_producto, p.cantidad, p.precio_unitario, 0, Number(p.precio_unitario) * Number(p.cantidad)]
    );
  }

  await query('UPDATE pedidos SET estado = ?, updated_at = NOW() WHERE id_pedido = ?', ['entregado', id]);

  const [rows] = await query('SELECT * FROM ventas WHERE id_venta = ?', [ventaId]);
  rows[0].productos = detalle;
  return recalc(rows[0]);
}
