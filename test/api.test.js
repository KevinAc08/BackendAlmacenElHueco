import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

async function withServer(run) {
  const server = createApp().listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  const port = server.address().port;
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

test('health check responde con el sobre uniforme', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).ok, true);
  });
});

test('crea, lista y obtiene detalle de pedidos', async () => {
  await withServer(async baseUrl => {
    const created = await fetch(`${baseUrl}/api/v1/pedidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_cliente: 5, metodo_pago: 'efectivo', cliente: 'Prueba Uno' })
    });
    assert.equal(created.status, 201);
    const pedido = await created.json();
    assert.equal(pedido.ok, true);

    const detail = await fetch(`${baseUrl}/api/v1/pedidos/${pedido.data.id}`);
    assert.equal(detail.status, 200);
    assert.equal((await detail.json()).data.codigo, pedido.data.codigo);

    const list = await fetch(`${baseUrl}/api/v1/pedidos?page=1&limit=10`);
    assert.equal(list.status, 200);
  });
});

test('crea una venta y devuelve su detalle', async () => {
  await withServer(async baseUrl => {
    const created = await fetch(`${baseUrl}/api/v1/ventas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id_cliente: 1,
        cliente: 'Cliente mostrador',
        metodo_pago: 'efectivo',
        productos: [{ id_producto: 1, nombre: 'Producto 1', cantidad: 2, precio_unitario: 5000 }]
      })
    });
    assert.equal(created.status, 201);
    const venta = await created.json();
    assert.equal(venta.data.total, 11900);

    const detail = await fetch(`${baseUrl}/api/v1/ventas/${venta.data.id}`);
    assert.equal(detail.status, 200);
  });
});
