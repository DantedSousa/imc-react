import { describe, it, expect, vi } from 'vitest';
import handler from '../../api/imc.js';

function criarResposta() {
  const res = {
    statusCode: 200,
    headers: {},
    body: '',

    setHeader(nome, valor) {
      this.headers[nome] = valor;
    },

    status(codigo) {
      this.statusCode = codigo;
      return this;
    },

    json(dados) {
      this.body = dados;
      return this;
    }
  };

  return res;
}

describe('API de cálculo de IMC', () => {
  it('calcula o IMC com método POST', async () => {
    const req = {
      method: 'POST',
      body: {
        peso: 70,
        altura: 1.75
      }
    };

    const res = criarResposta();

    await handler(req, res);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      imc: 22.86,
      situacao: 'Peso adequado'
    });
  });

  it('rejeita métodos diferentes de POST', async () => {
    const req = {
      method: 'GET'
    };

    const res = criarResposta();

    await handler(req, res);

    expect(res.statusCode).toBe(405);
    expect(res.body).toHaveProperty('erro');
    expect(res.headers.Allow).toBe('POST');
  });

  it('rejeita JSON inválido', async () => {
    const req = {
      method: 'POST',
      body: '{json-invalido'
    };

    const res = criarResposta();

    await handler(req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });

  it('rejeita dados inválidos', async () => {
    const req = {
      method: 'POST',
      body: {
        peso: 0,
        altura: 1.75
      }
    };

    const res = criarResposta();

    await handler(req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('erro');
  });
});
