import { store } from '../../data/store.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

function recalc(pedido) {
  pedido.subtotal = pedido.productos.reduce((sum, p) => sum + p.precio_unitario * p.cantidad, 0);
  pedido.iva = Number((pedido.subtotal * 0.19).toFixed(2));
  pedido.total = pedido.subtotal + pedido.iva;
  pedido.saldo = pedido.metodo_pago === 'credito' ? pedido.total : pedido.total - (pedido.abonos || []).reduce((s, a) => s + a.valor, 0);
  return pedido;
}

export function create(body) {
  if (!body.id_cliente || !body.metodo_pago) throw fail(422, 'VALIDATION_ERROR', 'Faltan campos obligatorios');
  if (!['efectivo', 'transferencia', 'credito'].includes(body.metodo_pago)) throw fail(422, 'VALIDATION_ERROR', 'Método de pago inválido');
  const pedido = { id: store.pedidos.length + 1, codigo: `PED-${String(store.pedidos.length + 1).padStart(6, '0')}`, id_cliente: body.id_cliente, cliente: body.cliente || 'Cliente', metodo_pago: body.metodo_pago, estado: 'pendiente', productos: [], abonos: [], vencimiento: null, created_at: new Date().toISOString() };
  recalc(pedido);
  store.pedidos.push(pedido);
  return pedido;
}

export function addProduct(id, body) {
  const pedido = store.pedidos.find(p => p.id === Number(id));
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (!['pendiente', 'preparacion'].includes(pedido.estado)) throw fail(409, 'INVALID_STATE', 'El pedido no admite cambios');
  if (!body.id_producto || !Number.isInteger(body.cantidad) || body.cantidad <= 0) throw fail(422, 'VALIDATION_ERROR', 'Cantidad inválida');
  const existing = pedido.productos.find(p => p.id_producto === body.id_producto);
  if (existing) existing.cantidad += body.cantidad;
  else pedido.productos.push({ id_producto: body.id_producto, nombre: body.nombre || `Producto ${body.id_producto}`, cantidad: body.cantidad, precio_unitario: Number(body.precio_unitario || 0) });
  recalc(pedido);
  return pedido;
}

export function removeProduct(id, idProducto) {
  const pedido = store.pedidos.find(p => p.id === Number(id));
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (!['pendiente', 'preparacion'].includes(pedido.estado)) throw fail(409, 'INVALID_STATE', 'El pedido no admite cambios');
  pedido.productos = pedido.productos.filter(p => p.id_producto !== Number(idProducto));
  return recalc(pedido);
}

export function changeState(id, estado) {
  const pedido = store.pedidos.find(p => p.id === Number(id));
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  const allowed = ['pendiente', 'confirmado', 'preparacion', 'entregado', 'enviado', 'anulado'];
  if (!allowed.includes(estado)) throw fail(422, 'VALIDATION_ERROR', 'Estado inválido');
  pedido.estado = estado;
  if (estado === 'confirmado' && pedido.metodo_pago !== 'credito') pedido.vencimiento = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  return pedido;
}

export function list(query) {
  let rows = [...store.pedidos];
  if (query.q) {
    const q = String(query.q).toLowerCase();
    rows = rows.filter(p => p.codigo.toLowerCase().includes(q) || p.cliente.toLowerCase().includes(q));
  }
  if (query.estado) rows = rows.filter(p => p.estado === query.estado);
  if (query.id_cliente) rows = rows.filter(p => p.id_cliente === Number(query.id_cliente));
  if (query.desde) rows = rows.filter(p => p.created_at >= query.desde);
  if (query.hasta) rows = rows.filter(p => p.created_at <= query.hasta);
  return paginate(rows.sort((a, b) => b.id - a.id), query);
}

export function search(query) {
  if (!query.q) return paginate(store.pedidos, query);
  const q = String(query.q).toLowerCase();
  const rows = store.pedidos.filter(p => p.codigo.toLowerCase().includes(q) || p.cliente.toLowerCase().includes(q));
  return paginate(rows, query);
}

export function detail(id) {
  const pedido = store.pedidos.find(p => p.id === Number(id));
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  return pedido;
}

export function cancel(id, motivo) {
  const pedido = detail(id);
  if (['entregado', 'enviado', 'anulado'].includes(pedido.estado)) throw fail(409, 'INVALID_STATE', 'El pedido no puede anularse');
  pedido.estado = 'anulado';
  pedido.motivo_anulacion = motivo || 'Anulado';
  return pedido;
}

export function pdf(id) {
  const pedido = detail(id);
  return simplePdf(`Pedido ${pedido.codigo}`, [`Cliente: ${pedido.cliente}`, `Total: ${pedido.total}`, `Saldo: ${pedido.saldo}`, `Estado: ${pedido.estado}`]);
}

export function expiring(horas = '2') {
  const cutoff = Date.now() + Number(horas) * 60 * 60 * 1000;
  return store.pedidos.filter(p => p.vencimiento && new Date(p.vencimiento).getTime() <= cutoff);
}

export function ship(id, body) {
  const pedido = detail(id);
  if (pedido.saldo > 0 && pedido.metodo_pago !== 'credito') throw fail(409, 'PAYMENT_REQUIRED', 'El pedido tiene saldo pendiente');
  pedido.estado = 'enviado';
  pedido.envio = { transportadora: body.transportadora, guia: body.guia, flete: Number(body.flete || 0) };
  return pedido;
}

export function report(query) {
  const text = ['codigo,cliente,estado,total', ...store.pedidos.map(p => `${p.codigo},${p.cliente},${p.estado},${p.total}`)].join('\n');
  return query.formato === 'pdf' ? simplePdf('Informe de pedidos', store.pedidos.map(p => `${p.codigo} ${p.estado} ${p.total}`)) : text;
}
