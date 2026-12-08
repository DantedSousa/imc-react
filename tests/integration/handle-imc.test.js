import { describe, it, expect } from 'vitest';
import { processarIMC } from '../../src/handle-imc.js';

describe('Integração do processamento de IMC', () => {
  it('retorna IMC e classificação para dados válidos', () => {
    const resultado = processarIMC({
      peso: 70,
      altura: 1.75
    });

    expect(resultado.status).toBe(200);
    expect(resultado.corpo).toEqual({
      imc: 22.86,
      situacao: 'Peso adequado'
    });
  });

  it('retorna erro 400 para peso inválido', () => {
    const resultado = processarIMC({
      peso: 0,
      altura: 1.75
    });

    expect(resultado.status).toBe(400);
    expect(resultado.corpo).toHaveProperty('erro');
  });

  it('retorna erro 400 para altura inválida', () => {
    const resultado = processarIMC({
      peso: 70,
      altura: 0
    });

    expect(resultado.status).toBe(400);
    expect(resultado.corpo).toHaveProperty('erro');
  });

  it('retorna erro 400 quando os dados estão ausentes', () => {
    const resultado = processarIMC({});

    expect(resultado.status).toBe(400);
    expect(resultado.corpo).toHaveProperty('erro');
  });
});
