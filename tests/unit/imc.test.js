import { describe, it, expect } from 'vitest';
import { calcularIMC, classificarIMC } from '../../src/imc.js';

describe('Cálculo do IMC', () => {
  it('calcula corretamente o IMC', () => {
    expect(calcularIMC(70, 1.75)).toBe(22.86);
  });

  it('rejeita peso inválido', () => {
    expect(() => calcularIMC(0, 1.75)).toThrow(RangeError);
  });

  it('rejeita altura inválida', () => {
    expect(() => calcularIMC(70, 0)).toThrow(RangeError);
  });
});

describe('Classificação do IMC', () => {
  it('classifica abaixo do peso', () => {
    expect(classificarIMC(18.49)).toBe('Abaixo do peso');
  });

  it('classifica peso adequado', () => {
    expect(classificarIMC(22.86)).toBe('Peso adequado');
  });

  it('classifica sobrepeso', () => {
    expect(classificarIMC(27)).toBe('Sobrepeso');
  });

  it('classifica obesidade grau I', () => {
    expect(classificarIMC(32)).toBe('Obesidade grau I');
  });

  it('classifica obesidade grau II', () => {
    expect(classificarIMC(37)).toBe('Obesidade grau II');
  });

  it('classifica obesidade grau III', () => {
    expect(classificarIMC(42)).toBe('Obesidade grau III');
  });
});
