import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

function recalc(pedido) {
  pedido.subtotal = pedido.productos.reduce((sum, p) => sum + Number(p.precio_unitario) * Number(p.cantidad), 0);
  pedido.iva = Number((pedido.subtotal * 0.19).toFixed(2));
  pedido.total = pedido.subtotal + pedido.iva;
  pedido.saldo = pedido.metodo_pago === 'credito' ? pedido.total : pedido.total - (pedido.abonos || []).reduce((s, a) => s + Number(a.valor), 0);
  return pedido;
}

export async function create(body, user) {
  if (!body.id_cliente || !body.metodo_pago) throw fail(422, 'VALIDATION_ERROR', 'Faltan campos obligatorios');
  if (!['efectivo', 'transferencia', 'credito'].includes(body.metodo_pago)) throw fail(422, 'VALIDATION_ERROR', 'Método de pago inválido');

  const [result] = await query(
    `INSERT INTO pedidos (codigo, id_cliente, metodo_pago, fecha, subtotal, iva, total, saldo, estado, id_vendedor, created_at)
     VALUES (?, ?, ?, NOW(), 0, 0, 0, 0, 'pendiente', ?, NOW())`,
    [`PED-${Date.now()}`, body.id_cliente, body.metodo_pago, user.id]
  );
  const id = result.insertId;

  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  return recalc(rows[0]);
}

export async function addProduct(id, body) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  const pedido = rows[0];
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (!['pendiente', 'preparacion'].includes(pedido.estado)) throw fail(409, 'INVALID_STATE', 'El pedido no admite cambios');

  await query(
    `INSERT INTO pedido_detalle (id_pedido, id_producto, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)`,
    [id, body.id_producto, body.cantidad, body.precio_unitario, Number(body.precio_unitario) * Number(body.cantidad)]
  );

  const [detalle] = await query('SELECT * FROM pedido_detalle WHERE id_pedido = ?', [id]);
  pedido.productos = detalle;
  return recalc(pedido);
}

export async function removeProduct(id, idProducto) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  const pedido = rows[0];
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (!['pendiente', 'preparacion'].includes(pedido.estado)) throw fail(409, 'INVALID_STATE', 'El pedido no admite cambios');

  await query('DELETE FROM pedido_detalle WHERE id_pedido = ? AND id_producto = ?', [id, idProducto]);
  const [detalle] = await query('SELECT * FROM pedido_detalle WHERE id_pedido = ?', [id]);
  pedido.productos = detalle;
  return recalc(pedido);
}

export async function changeState(id, estado) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  const pedido = rows[0];
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');

  const allowed = ['pendiente', 'confirmado', 'preparacion', 'entregado', 'enviado', 'anulado'];
  if (!allowed.includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');

  let vencimiento = null;
  if (estado === 'confirmado' && pedido.metodo_pago !== 'credito') {
    vencimiento = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  }

  await query('UPDATE pedidos SET estado = ?, vencimiento = ?, updated_at = NOW() WHERE id_pedido = ?', [estado, vencimiento, id]);
  const [updated] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  return updated[0];
}

export async function list(queryParams, user) {
  let sql = `SELECT p.* FROM pedidos p WHERE 1=1`;
  const params = [];

  if (queryParams.q) {
    sql += ` AND (p.codigo LIKE ? OR p.id_cliente LIKE ?)`;
    params.push(`%${queryParams.q}%`, `%${queryParams.q}%`);
  }
  if (queryParams.estado) { sql += ` AND p.estado = ?`; params.push(queryParams.estado); }
  if (queryParams.id_cliente) { sql += ` AND p.id_cliente = ?`; params.push(queryParams.id_cliente); }
  if (queryParams.desde) { sql += ` AND p.created_at >= ?`; params.push(queryParams.desde); }
  if (queryParams.hasta) { sql += ` AND p.created_at <= ?`; params.push(queryParams.hasta); }

  sql += ` ORDER BY p.id_pedido DESC`;

  const [all] = await query(sql, params);
  const page = Math.max(1, Number(queryParams.page || 1));
  const limit = Math.min(100, Math.max(1, Number(queryParams.limit || 10)));
  const data = all.slice((page - 1) * limit, page * limit);
  return { data, meta: { page, limit, total: all.length } };
}

export async function detail(id) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  const [detalle] = await query('SELECT * FROM pedido_detalle WHERE id_pedido = ?', [id]);
  rows[0].productos = detalle;
  return rows[0];
}

export async function cancel(id, motivo) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  const pedido = rows[0];
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (['entregado', 'enviado', 'anulado'].includes(pedido.estado)) throw fail(409, 'INVALID_STATE', 'El pedido no puede anularse');

  await query('UPDATE pedidos SET estado = ?, motivo_anulacion = ?, updated_at = NOW() WHERE id_pedido = ?', ['anulado', motivo || 'Anulado', id]);
  const [updated] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  return updated[0];
}

export async function pdf(id) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  return simplePdf(`Pedido ${rows[0].codigo}`, [
    `Cliente ID: ${rows[0].id_cliente}`,
    `Total: ${rows[0].total}`,
    `Saldo: ${rows[0].saldo}`,
    `Estado: ${rows[0].estado}`
  ]);
}

export async function expiring(horas = '2') {
  const cutoff = new Date(Date.now() + Number(horas) * 60 * 60 * 1000).toISOString();
  const [rows] = await query(
    `SELECT * FROM pedidos WHERE vencimiento IS NOT NULL AND vencimiento <= ? AND estado != 'anulado'`,
    [cutoff]
  );
  return rows;
}

export async function ship(id, body) {
  const [rows] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [id]);
  const pedido = rows[0];
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (pedido.saldo > 0 && pedido.metodo_pago !== 'credito') throw fail(409, 'PAYMENT_REQUIRED', 'El pedido tiene saldo pendiente');

  await query(
    `UPDATE pedidos SET estado = 'enviado', updated_at = NOW() WHERE id_pedido = ?`,
    [id]
  );
  return { ...pedido, estado: 'enviado', envio: body };
}

export async function report(queryParams) {
  const [rows] = await query('SELECT codigo, id_cliente, estado, total FROM pedidos ORDER BY id_pedido DESC');
  const text = ['codigo,cliente,estado,total', ...rows.map(r => `${r.codigo},${r.id_cliente},${r.estado},${r.total}`)].join('\n');
  return queryParams.formato === 'pdf'
    ? simplePdf('Informe de pedidos', rows.map(r => `${r.codigo} ${r.estado} ${r.total}`))
    : text;
}
