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
    const body = await response.json();
    assert.equal(body.ok, true);
  });
});

test('API externa geocodificación: buscar sin q retorna 422', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/api/v1/geocodificacion/buscar`);
    assert.equal(response.status, 422);
    const body = await response.json();
    assert.equal(body.ok, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });
});

test('API externa entrega: calcular costo sin coordenadas retorna 422', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/api/v1/entrega/costo`);
    assert.equal(response.status, 422);
    const body = await response.json();
    assert.equal(body.ok, false);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });
});

test('Ruta inexistente retorna 404 con sobre uniforme', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/api/v1/ruta-que-no-existe`);
    assert.equal(response.status, 404);
    const body = await response.json();
    assert.equal(body.ok, false);
    assert.equal(body.error.code, 'NOT_FOUND');
  });
});
