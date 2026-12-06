# prime-checker

Módulo de npm (CommonJS) que verifica si un número es primo.
Proyecto del laboratorio **Build a Prime Number Checker Module** de freeCodeCamp.

## Uso

```js
const { isPrime } = require('./index.js');

isPrime(7);   // true
isPrime(97);  // true
isPrime(1);   // false
isPrime(100); // false
```

`isPrime` devuelve `false` para cualquier valor que no sea un entero mayor que 1
(0, negativos, decimales, `NaN`, textos, etc.).

## Cómo funciona

1. Descarta todo lo que no sea un entero mayor que 1.
2. 2 y 3 son primos; los múltiplos de 2 o de 3 no lo son.
3. Todo primo mayor que 3 tiene la forma `6k ± 1`, así que solo prueba esos
   divisores hasta la raíz cuadrada del número.

## Pruebas

```bash
npm test
```

## Licencia

MIT
