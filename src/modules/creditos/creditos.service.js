import { store } from '../../data/store.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

export function createCredit(body) {
  if (!body.id_cliente || !body.cupo || !body.dia_pago) throw fail(422, 'VALIDATION_ERROR', 'Faltan datos del crédito');
  if (store.creditos.some(c => c.id_cliente === Number(body.id_cliente) && c.estado === 'habilitado')) throw fail(409, 'DUPLICATE_CREDIT', 'El cliente ya tiene un crédito habilitado');
  const credit = { id: store.creditos.length + 1, codigo: `CRE-${String(store.creditos.length + 1).padStart(6, '0')}`, id_cliente: Number(body.id_cliente), cliente: body.cliente || `Cliente ${body.id_cliente}`, cupo: Number(body.cupo), cupo_disponible: Number(body.cupo), saldo: 0, estado: 'habilitado', fecha_otorgamiento: new Date().toISOString(), dia_pago: Number(body.dia_pago) };
  store.creditos.push(credit);
  return credit;
}

export function listCredits(query) {
  let rows = [...store.creditos];
  if (query.id_cliente) rows = rows.filter(c => c.id_cliente === Number(query.id_cliente));
  if (query.estado) rows = rows.filter(c => c.estado === query.estado);
  if (query.q) {
    const q = String(query.q).toLowerCase();
    rows = rows.filter(c => c.codigo.toLowerCase().includes(q) || c.cliente.toLowerCase().includes(q));
  }
  if (query.criterio === 'codigo' && query.q) rows = rows.filter(c => c.codigo.toLowerCase().includes(query.q.toLowerCase()));
  if (query.sort === 'saldo') rows.sort((a, b) => b.saldo - a.saldo);
  return paginate(rows, query);
}

export function creditDetail(id) {
  const credit = store.creditos.find(c => c.id === Number(id));
  if (!credit) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');
  return { ...credit, pedidos: store.pedidos.filter(p => p.id_cliente === credit.id_cliente && p.metodo_pago === 'credito'), abonos: store.abonos.filter(a => a.id_credito === credit.id) };
}

export function changeCreditState(id, estado) {
  const credit = store.creditos.find(c => c.id === Number(id));
  if (!credit) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');
  if (!['habilitado', 'vencido', 'finalizado'].includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  if (estado === 'finalizado' && credit.saldo > 0) throw fail(409, 'BALANCE_PENDING', 'No se puede finalizar un crédito con saldo');
  credit.estado = estado;
  return credit;
}

export function cancelCredit(id, motivo) {
  const credit = store.creditos.find(c => c.id === Number(id));
  if (!credit) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');
  if (credit.estado === 'anulado') throw fail(409, 'INVALID_STATE', 'El crédito ya está anulado');
  credit.estado = 'anulado';
  credit.motivo_anulacion = motivo || 'Anulado';
  return credit;
}

export function createPayment(pedidoId, body, estado) {
  const pedido = store.pedidos.find(p => p.id === Number(pedidoId));
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  const valor = Number(body.valor);
  if (!valor || valor <= 0 || valor > pedido.saldo) throw fail(422, 'VALIDATION_ERROR', 'El abono debe ser mayor que cero y no exceder el saldo');
  const abono = { id: store.abonos.length + 1, codigo: `ABO-${String(store.abonos.length + 1).padStart(6, '0')}`, id_pedido: pedido.id, id_cliente: pedido.id_cliente, cliente: pedido.cliente, id_credito: pedido.metodo_pago === 'credito' ? body.id_credito || null : null, valor, fecha: new Date().toISOString(), metodo_pago: body.metodo_pago || 'efectivo', soporte: body.soporte || null, estado, saldo_restante: pedido.saldo - valor };
  store.abonos.push(abono);
  if (estado === 'pagado') {
    pedido.abonos = pedido.abonos || [];
    pedido.abonos.push(abono);
    pedido.saldo -= valor;
    if (abono.id_credito) {
      const credit = store.creditos.find(c => c.id === abono.id_credito);
      if (credit) { credit.saldo = Math.max(0, credit.saldo - valor); credit.cupo_disponible = Math.min(credit.cupo, credit.cupo_disponible + valor); }
    }
  }
  abono.saldo_restante = pedido.saldo;
  return abono;
}

export function verifyPayment(id, body) {
  const abono = store.abonos.find(a => a.id === Number(id));
  if (!abono) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  if (abono.estado !== 'pendiente') throw fail(409, 'INVALID_STATE', 'Solo se pueden verificar abonos pendientes');
  if (body.estado === 'rechazado') { abono.estado = 'rechazado'; abono.motivo_rechazo = body.motivo || 'Rechazado'; return abono; }
  if (body.estado !== 'pagado') throw fail(422, 'VALIDATION_ERROR', 'Estado de verificación inválido');
  const pedido = store.pedidos.find(p => p.id === abono.id_pedido);
  abono.estado = 'pagado';
  if (pedido) { pedido.saldo -= abono.valor; abono.saldo_restante = pedido.saldo; pedido.abonos = pedido.abonos || []; pedido.abonos.push(abono); }
  return abono;
}

export function listPayments(query) {
  let rows = [...store.abonos];
  if (query.id_cliente) rows = rows.filter(a => a.id_cliente === Number(query.id_cliente));
  if (query.estado) rows = rows.filter(a => a.estado === query.estado);
  if (query.q) {
    const q = String(query.q).toLowerCase();
    rows = rows.filter(a => a.codigo.toLowerCase().includes(q) || a.cliente.toLowerCase().includes(q));
  }
  return paginate(rows, query);
}

export function paymentDetail(id) {
  const abono = store.abonos.find(a => a.id === Number(id));
  if (!abono) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  return abono;
}

export function cancelPayment(id, motivo) {
  const abono = store.abonos.find(a => a.id === Number(id));
  if (!abono) throw fail(404, 'NOT_FOUND', 'Abono no encontrado');
  if (abono.estado === 'anulado') throw fail(409, 'INVALID_STATE', 'El abono ya está anulado');
  abono.estado = 'anulado';
  abono.motivo_anulacion = motivo || 'Anulado';
  const pedido = store.pedidos.find(p => p.id === abono.id_pedido);
  if (pedido) pedido.saldo += abono.valor;
  if (abono.id_credito) {
    const credit = store.creditos.find(c => c.id === abono.id_credito);
    if (credit) { credit.saldo += abono.valor; credit.cupo_disponible = Math.max(0, credit.cupo_disponible - abono.valor); }
  }
  return abono;
}

export function paymentPdf(id) {
  const abono = paymentDetail(id);
  return simplePdf(`Abono ${abono.codigo}`, [`Cliente: ${abono.cliente}`, `Pedido: ${abono.id_pedido}`, `Valor: ${abono.valor}`, `Saldo restante: ${abono.saldo_restante}`]);
}

export function expiring(dias = '5') {
  return store.creditos.filter(c => c.estado === 'habilitado' && c.saldo > 0).slice(0, Number(dias));
}

export function reminder(id) {
  const credit = store.creditos.find(c => c.id === Number(id));
  if (!credit) throw fail(404, 'NOT_FOUND', 'Crédito no encontrado');
  const reminder = { id: store.recordatorios.length + 1, id_credito: credit.id, fecha: new Date().toISOString(), medio: 'correo' };
  store.recordatorios.push(reminder);
  return reminder;
}
