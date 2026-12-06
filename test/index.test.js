'use strict';

// ══ Pruebas de isPrime ─────────────────────────────────

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isPrime } = require('../index.js');

test('devuelve true para números primos', () => {
  for (const n of [2, 3, 5, 7, 11, 13, 97, 7919]) {
    assert.equal(isPrime(n), true, `isPrime(${n}) debería ser true`);
  }
});

test('devuelve false para números que no son primos', () => {
  for (const n of [1, 4, 9, 15, 25, 49, 100, 7917]) {
    assert.equal(isPrime(n), false, `isPrime(${n}) debería ser false`);
  }
});

test('devuelve false para 0, negativos y decimales', () => {
  for (const n of [0, -1, -7, 2.5, 7.1]) {
    assert.equal(isPrime(n), false, `isPrime(${n}) debería ser false`);
  }
});

test('devuelve false para valores que no son números', () => {
  for (const value of ['7', null, undefined, NaN, Infinity]) {
    assert.equal(isPrime(value), false, `isPrime(${String(value)}) debería ser false`);
  }
});
