import { store } from '../../data/store.js';
import { fail } from '../../utils/responses.js';
import { simplePdf } from '../../utils/pdf.js';

function paginate(rows, query) {
  const page = Math.max(1, Number(query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit || 10)));
  return { data: rows.slice((page - 1) * limit, page * limit), meta: { page, limit, total: rows.length } };
}

function recalc(venta) {
  venta.subtotal = venta.productos.reduce((sum, p) => sum + p.precio_unitario * p.cantidad, 0);
  venta.iva = Number((venta.subtotal * 0.19).toFixed(2));
  venta.total = venta.subtotal + venta.iva;
  return venta;
}

export function create(body, user) {
  if (!body.id_cliente || !body.productos?.length) throw fail(422, 'VALIDATION_ERROR', 'Cliente y productos son obligatorios');
  if (!['efectivo', 'transferencia'].includes(body.metodo_pago)) throw fail(422, 'VALIDATION_ERROR', 'Método de pago inválido');
  const productos = body.productos.map(p => ({
    id_producto: p.id_producto,
    nombre: p.nombre || `Producto ${p.id_producto}`,
    cantidad: p.cantidad,
    precio_unitario: Number(p.precio_unitario || 0),
    costo_unitario: Number(p.costo_unitario || 0)
  }));
  const venta = { id: store.ventas.length + 1, codigo: `VEN-${String(store.ventas.length + 1).padStart(6, '0')}`, id_cliente: body.id_cliente, cliente: body.cliente || 'Cliente mostrador', id_vendedor: user.id, metodo_pago: body.metodo_pago, fecha: new Date().toISOString(), productos, estado: 'en_proceso' };
  recalc(venta);
  store.ventas.push(venta);
  return venta;
}

export function confirm(id) {
  const venta = detail(id);
  if (venta.estado !== 'en_proceso') throw fail(409, 'INVALID_STATE', 'Solo las ventas en proceso pueden confirmarse');
  venta.estado = 'confirmada';
  venta.fecha_confirmacion = new Date().toISOString();
  return venta;
}

export function addProduct(id, body) {
  const venta = detail(id);
  if (venta.estado !== 'en_proceso') throw fail(409, 'INVALID_STATE', 'Solo las ventas en proceso pueden modificarse');
  if (!body.id_producto || !Number.isInteger(body.cantidad) || body.cantidad <= 0) throw fail(422, 'VALIDATION_ERROR', 'Producto o cantidad inválidos');
  const existing = venta.productos.find(p => p.id_producto === body.id_producto);
  if (existing) existing.cantidad += body.cantidad;
  else venta.productos.push({ id_producto: body.id_producto, nombre: body.nombre || `Producto ${body.id_producto}`, cantidad: body.cantidad, precio_unitario: Number(body.precio_unitario || 0), costo_unitario: Number(body.costo_unitario || 0) });
  return recalc(venta);
}

export function removeProduct(id, idProducto) {
  const venta = detail(id);
  if (venta.estado !== 'en_proceso') throw fail(409, 'INVALID_STATE', 'Solo las ventas en proceso pueden modificarse');
  venta.productos = venta.productos.filter(p => p.id_producto !== Number(idProducto));
  return recalc(venta);
}

export function list(query) {
  let rows = [...store.ventas];
  if (query.estado) rows = rows.filter(v => v.estado === query.estado);
  if (query.cliente) rows = rows.filter(v => v.cliente.toLowerCase().includes(String(query.cliente).toLowerCase()));
  if (query.desde) rows = rows.filter(v => v.fecha >= query.desde);
  if (query.hasta) rows = rows.filter(v => v.fecha <= query.hasta);
  if (query.q) {
    const q = String(query.q).toLowerCase();
    rows = rows.filter(v => v.codigo.toLowerCase().includes(q) || v.cliente.toLowerCase().includes(q));
  }
  if (query.fecha) rows = rows.filter(v => v.fecha.slice(0, 10) === query.fecha);
  return paginate(rows.sort((a, b) => b.id - a.id), query);
}

export function report(query) {
  const rows = list(query).data;
  if (query.formato === 'xlsx') {
    const campos = query.campos ? String(query.campos).split(',') : ['codigo', 'fecha', 'cliente', 'total', 'metodo_pago', 'estado'];
    const header = campos.join('\t');
    const body = rows.map(row => campos.map(campo => row[campo] ?? '').join('\t')).join('\n');
    return Buffer.from(`${header}\n${body}`, 'utf8');
  }
  return simplePdf('Informe de ventas', rows.map(v => `${v.codigo} ${v.cliente} ${v.total} ${v.estado}`));
}

export function cancel(id, motivo) {
  const venta = detail(id);
  if (venta.estado === 'anulada') throw fail(409, 'INVALID_STATE', 'La venta ya está anulada');
  venta.estado = 'anulada';
  venta.motivo_anulacion = motivo || 'Anulada';
  venta.fecha_anulacion = new Date().toISOString();
  return venta;
}

export function pdf(id) {
  const venta = detail(id);
  return simplePdf(`Venta ${venta.codigo}`, [`Cliente: ${venta.cliente}`, `Total: ${venta.total}`, `IVA: ${venta.iva}`, `Estado: ${venta.estado}`]);
}

export function detail(id) {
  const venta = store.ventas.find(v => v.id === Number(id));
  if (!venta) throw fail(404, 'NOT_FOUND', 'Venta no encontrada');
  return venta;
}

export function invoicePedido(id, user) {
  const pedido = store.pedidos.find(p => p.id === Number(id));
  if (!pedido) throw fail(404, 'NOT_FOUND', 'Pedido no encontrado');
  if (pedido.saldo > 0 && pedido.metodo_pago !== 'credito') throw fail(409, 'PAYMENT_REQUIRED', 'El pedido tiene saldo pendiente');
  const venta = { id: store.ventas.length + 1, codigo: `VEN-${String(store.ventas.length + 1).padStart(6, '0')}`, id_pedido: pedido.id, id_cliente: pedido.id_cliente, cliente: pedido.cliente, id_vendedor: user.id, metodo_pago: pedido.metodo_pago === 'credito' ? 'credito' : pedido.metodo_pago, fecha: new Date().toISOString(), productos: pedido.productos, estado: 'confirmada' };
  recalc(venta);
  store.ventas.push(venta);
  pedido.estado = 'entregado';
  return venta;
}
