import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularIMC, classificarIMC } from '../../src/imc.js';

test('calcula IMC corretamente: 70 kg e 1,75 m', () => {
  assert.equal(calcularIMC(70, 1.75), 22.86);
});

test('calcula IMC corretamente: 80 kg e 1,80 m', () => {
  assert.equal(calcularIMC(80, 1.8), 24.69);
});

test('arredonda o resultado para duas casas decimais', () => {
  assert.equal(calcularIMC(60, 1.7), 20.76);
});

test('rejeita peso zero', () => {
  assert.throws(() => calcularIMC(0, 1.75), RangeError);
});

test('rejeita peso negativo', () => {
  assert.throws(() => calcularIMC(-1, 1.75), RangeError);
});

test('rejeita peso acima de 600 kg', () => {
  assert.throws(() => calcularIMC(601, 1.75), RangeError);
});

test('rejeita peso não numérico', () => {
  assert.throws(() => calcularIMC(NaN, 1.75), RangeError);
});

test('rejeita peso infinito', () => {
  assert.throws(() => calcularIMC(Infinity, 1.75), RangeError);
});

test('rejeita altura abaixo de 0,5 m', () => {
  assert.throws(() => calcularIMC(70, 0.49), RangeError);
});

test('rejeita altura acima de 2,7 m', () => {
  assert.throws(() => calcularIMC(70, 2.71), RangeError);
});

test('rejeita altura não numérica', () => {
  assert.throws(() => calcularIMC(70, NaN), RangeError);
});

test('classifica IMC 18,49 como abaixo do peso', () => {
  assert.equal(classificarIMC(18.49), 'Abaixo do peso');
});

test('classifica IMC 18,5 como peso adequado', () => {
  assert.equal(classificarIMC(18.5), 'Peso adequado');
});

test('classifica IMC 24,99 como peso adequado', () => {
  assert.equal(classificarIMC(24.99), 'Peso adequado');
});

test('classifica IMC 25 como sobrepeso', () => {
  assert.equal(classificarIMC(25), 'Sobrepeso');
});

test('classifica IMC 29,99 como sobrepeso', () => {
  assert.equal(classificarIMC(29.99), 'Sobrepeso');
});

test('classifica IMC 30 como obesidade grau I', () => {
  assert.equal(classificarIMC(30), 'Obesidade grau I');
});

test('classifica IMC 34,99 como obesidade grau I', () => {
  assert.equal(classificarIMC(34.99), 'Obesidade grau I');
});

test('classifica IMC 35 como obesidade grau II', () => {
  assert.equal(classificarIMC(35), 'Obesidade grau II');
});

test('classifica IMC 39,99 como obesidade grau II', () => {
  assert.equal(classificarIMC(39.99), 'Obesidade grau II');
});

test('classifica IMC 40 como obesidade grau III', () => {
  assert.equal(classificarIMC(40), 'Obesidade grau III');
});
