import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import handler from '../../api/imc.js';

let server;
let baseURL;

before(async () => {
  server = createServer(async (req, res) => {
    const response = {
      setHeader: (name, value) => res.setHeader(name, value),
      status(code) {
        res.statusCode = code;
        return this;
      },
      json(data) {
        res.end(JSON.stringify(data));
        return this;
      }
    };

    await handler(req, response);
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  baseURL = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
});

test('POST calcula IMC corretamente', async () => {
  const response = await fetch(`${baseURL}/api/imc`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ peso: 70, altura: 1.75 })
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    imc: 22.86,
    situacao: 'Peso adequado'
  });
});

test('rejeita método diferente de POST', async () => {
  const response = await fetch(`${baseURL}/api/imc`);

  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'POST');
  assert.deepEqual(await response.json(), {
    erro: 'Método não permitido. Utilize POST.'
  });
});

test('rejeita JSON inválido', async () => {
  const response = await fetch(`${baseURL}/api/imc`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{json-invalido'
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    erro: 'JSON inválido.'
  });
});

test('rejeita dados inválidos', async () => {
  const response = await fetch(`${baseURL}/api/imc`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ peso: 0, altura: 1.75 })
  });

  assert.equal(response.status, 400);
  assert.ok((await response.json()).erro);
});

test('regressão HTTP: IMC 25 deve ser Sobrepeso', async () => {
  const response = await fetch(`${baseURL}/api/imc`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ peso: 100, altura: 2 })
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    imc: 25,
    situacao: 'Sobrepeso'
  });
});
