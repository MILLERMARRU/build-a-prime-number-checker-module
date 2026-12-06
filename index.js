'use strict';

// ══ Verificador de números primos ──────────────────────

/**
 * Indica si un número es primo.
 *
 * Un número primo es un entero mayor que 1 que solo es divisible
 * entre 1 y entre sí mismo (2, 3, 5, 7, 11, ...).
 *
 * @param {number} number - Número a verificar.
 * @returns {boolean} `true` si es primo, `false` en cualquier otro caso.
 */
function isPrime(number) {
  // Solo los enteros mayores que 1 pueden ser primos
  if (typeof number !== 'number' || !Number.isInteger(number) || number < 2) {
    return false;
  }

  // 2 y 3 son primos
  if (number < 4) {
    return true;
  }

  // Descarta de una vez los múltiplos de 2 y de 3
  if (number % 2 === 0 || number % 3 === 0) {
    return false;
  }

  // Todo primo mayor que 3 tiene la forma 6k ± 1,
  // así que basta con probar esos divisores hasta la raíz cuadrada
  for (let divisor = 5; divisor * divisor <= number; divisor += 6) {
    if (number % divisor === 0 || number % (divisor + 2) === 0) {
      return false;
    }
  }

  return true;
}

module.exports = { isPrime };
