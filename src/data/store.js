export const store = {
  pedidos: [
    { id: 1, codigo: 'PED-000001', id_cliente: 1, cliente: 'Cliente mostrador', metodo_pago: 'efectivo', estado: 'pendiente', total: 125000, subtotal: 105042, iva: 19958, saldo: 125000, vencimiento: null, productos: [], created_at: new Date().toISOString() }
  ],
  creditos: [
    { id: 1, codigo: 'CRE-000001', id_cliente: 2, cliente: 'Mayorista Uno', cupo: 500000, cupo_disponible: 350000, saldo: 150000, estado: 'habilitado', fecha_otorgamiento: '2026-11-01', dia_pago: 30 }
  ],
  abonos: [],
  ventas: [],
  recordatorios: []
};
