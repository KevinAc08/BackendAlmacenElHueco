import { query } from '../../config/db.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export async function createCredit(body) {
  if (!body.id_cliente || !body.cupo || !body.dia_pago) throw fail(422, 'VALIDATION_ERROR', 'Faltan datos del crédito');

  const [existente] = await query(
    `SELECT id FROM creditos WHERE id_cliente = ? AND estado = 'habilitado'`,
    [body.id_cliente]
  );
  if (existente.length > 0) throw fail(409, 'DUPLICATE_CREDIT', 'El cliente ya tiene un crédito habilitado');

  const [result] = await query(
    `INSERT INTO creditos (codigo, id_cliente, cupo, cupo_disponible, saldo, estado, fecha_otorgamiento, dia_pago, created_at)
     VALUES (?, ?, ?, ?, 0, 'habilitado', NOW(), ?, NOW())`,
    [`CRE-${Date.now()}`, body.id_cliente, body.cupo, body.cupo, body.dia_pago]
  );

  const [rows] = await query('SELECT * FROM creditos WHERE id_credito = ?', [result.insertId]);
  return rows[0];
}

export async function listCredits(query) {
  let sql = `SELECT * FROM creditos WHERE 1=1`;
  const params = [];
  if (query.id_cliente) { sql += ` AND id_cliente = ?`; params.push(query.id_cliente); }
  if (query.estado) { sql += ` AND estado = ?`; params.push(query.estado); }
  if (query.q) { sql += ` AND (codigo LIKE ? OR id_cliente LIKE ?)`; params.push(`%${query.q}%`, `%${query.q}%`); }

  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function creditDetail(id) {
  const [rows] = await query('SELECT * FROM creditos WHERE id_credito = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');
  const [pedidos] = await query('SELECT * FROM pedidos WHERE id_cliente = ? AND metodo_pago = ?', [rows[0].id_cliente, 'credito']);
  const [abonos] = await query('SELECT * FROM abonos WHERE id_credito = ?', [id]);
  return { ...rows[0], pedidos, abonos };
}

export async function changeCreditState(id, estado) {
  const [rows] = await query('SELECT * FROM creditos WHERE id_credito = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');

  if (!['habilitado', 'vencido', 'finalizado'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  if (estado === 'finalizado' && rows[0].saldo > 0) throw fail(409, 'BALANCE_PENDING', 'No se puede finalizar un crédito con saldo');

  await query('UPDATE creditos SET estado = ?, updated_at = NOW() WHERE id_credito = ?', [estado, id]);
  const [updated] = await query('SELECT * FROM creditos WHERE id_credito = ?', [id]);
  return updated[0];
}

export async function cancelCredit(id, motivo) {
  const [rows] = await query('SELECT * FROM creditos WHERE id_credito = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');
  if (rows[0].estado === 'anulado') throw fail(409, 'INVALID_STATE', 'El crédito ya está anulado');

  await query('UPDATE creditos SET estado = ?, motivo_anulacion = ?, updated_at = NOW() WHERE id_credito = ?', ['anulado', motivo || 'Anulado', id]);
  const [updated] = await query('SELECT * FROM creditos WHERE id_credito = ?', [id]);
  return updated[0];
}

export async function createPayment(pedidoId, body, estado) {
  const [pedidos] = await query('SELECT * FROM pedidos WHERE id_pedido = ?', [pedidoId]);
  if (!pedidos[0]) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');

  const pedido = pedidos[0];
  const valor = Number(body.valor);
  if (!valor || valor <= 0 || valor > pedido.saldo) throw fail(422, 'VALIDATION_ERROR', 'El abono debe ser mayor que cero y no exceder el saldo');

  const idCredito = pedido.metodo_pago === 'credito' ? (body.id_credito || null) : null;

  const [result] = await query(
    `INSERT INTO abonos (codigo, id_pedido, id_credito, id_cliente, valor, metodo_pago, fecha, soporte, estado, saldo_restante, created_at)
     VALUES (?, ?, ?, ?, ?, ?, NOW(), ?, ?, ?, NOW())`,
    [`ABO-${Date.now()}`, pedido.id, idCredito, pedido.id_cliente, valor, body.metodo_pago || 'efectivo', body.soporte || null, estado, pedido.saldo - valor]
  );

  if (estado === 'pagado') {
    await query('UPDATE pedidos SET saldo = saldo - ?, updated_at = NOW() WHERE id_pedido = ?', [valor, pedido.id]);
    if (idCredito) {
      await query(
        `UPDATE creditos SET saldo = GREATEST(0, saldo - ?), cupo_disponible = LEAST(cupo, cupo_disponible + ?), updated_at = NOW() WHERE id_credito = ?`,
        [valor, valor, idCredito]
      );
    }
  }

  const [abonos] = await query('SELECT * FROM abonos WHERE id_abono = ?', [result.insertId]);
  return abonos[0];
}

export async function verifyPayment(id, body) {
  const [abonos] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
  if (!abonos[0]) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  if (abonos[0].estado !== 'pendiente') throw fail(409, 'INVALID_STATE', 'Solo se pueden verificar abonos pendientes');

  if (body.estado === 'rechazado') {
    await query('UPDATE abonos SET estado = ?, motivo_rechazo = ? WHERE id_abono = ?', ['rechazado', body.motivo || 'Rechazado', id]);
    const [updated] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
    return updated[0];
  }
  if (body.estado !== 'pagado') throw fail(422, 'VALIDATION_ERROR', 'Estado de verificación inválido');

  await query('UPDATE abonos SET estado = ? WHERE id_abono = ?', ['pagado', id]);
  await query('UPDATE pedidos SET saldo = GREATEST(0, saldo - ?), updated_at = NOW() WHERE id_pedido = ?', [abonos[0].valor, abonos[0].id_pedido]);

  const [updated] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
  return updated[0];
}

export async function listPayments(query) {
  let sql = `SELECT * FROM abonos WHERE 1=1`;
  const params = [];
  if (query.id_cliente) { sql += ` AND id_cliente = ?`; params.push(query.id_cliente); }
  if (query.estado) { sql += ` AND estado = ?`; params.push(query.estado); }
  if (query.q) { sql += ` AND (codigo LIKE ? OR id_cliente LIKE ?)`; params.push(`%${query.q}%`, `%${query.q}%`); }

  const [rows] = await query(sql, params);
  return paginate(rows, query);
}

export async function paymentDetail(id) {
  const [rows] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  return rows[0];
}

export async function cancelPayment(id, motivo) {
  const [rows] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  if (rows[0].estado === 'anulado') throw fail(409, 'INVALID_STATE', 'El abono ya está anulado');

  await query('UPDATE abonos SET estado = ?, motivo_anulacion = ? WHERE id_abono = ?', ['anulado', motivo || 'Anulado', id]);
  await query('UPDATE pedidos SET saldo = saldo + ?, updated_at = NOW() WHERE id_pedido = ?', [rows[0].valor, rows[0].id_pedido]);

  if (rows[0].id_credito) {
    await query(
      `UPDATE creditos SET saldo = saldo + ?, cupo_disponible = GREATEST(0, cupo_disponible - ?), updated_at = NOW() WHERE id_credito = ?`,
      [rows[0].valor, rows[0].valor, rows[0].id_credito]
    );
  }

  const [updated] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
  return updated[0];
}

export async function paymentPdf(id) {
  const [rows] = await query('SELECT * FROM abonos WHERE id_abono = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  return simplePdf(`Abono ${rows[0].codigo}`, [
    `Cliente ID: ${rows[0].id_cliente}`,
    `Pedido ID: ${rows[0].id_pedido}`,
    `Valor: ${rows[0].valor}`,
    `Saldo restante: ${rows[0].saldo_restante}`
  ]);
}

export async function expiring(dias = '5') {
  const [rows] = await query(
    `SELECT * FROM creditos WHERE estado = 'habilitado' AND saldo > 0 LIMIT ?`,
    [Number(dias)]
  );
  return rows;
}

export async function reminder(id) {
  const [rows] = await query('SELECT * FROM creditos WHERE id_credito = ?', [id]);
  if (!rows[0]) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');

  const [result] = await query(
    `INSERT INTO recordatorios (id_credito, fecha, medio, estado) VALUES (?, NOW(), 'correo', 'pendiente')`,
    [id]
  );
  return { id: result.insertId, id_credito: id, fecha: new Date().toISOString(), medio: 'correo' };
}
