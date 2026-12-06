# prime-checker

Módulo de Node.js para saber si un número es primo. No tiene dependencias y expone una sola función: `isPrime`.

```js
const { isPrime } = require('prime-checker');

isPrime(97);  // true
isPrime(100); // false
```

## Instalación

El paquete no está publicado en npm. Se instala directamente desde este repositorio:

```bash
npm install github:MILLERMARRU/build-a-prime-number-checker-module
```

## API

### `isPrime(number)`

Devuelve `true` si `number` es primo y `false` en cualquier otro caso.

| Parámetro | Tipo     | Descripción         |
| --------- | -------- | ------------------- |
| `number`  | `number` | Valor que se evalúa |

La función nunca lanza errores. Todo lo que no sea un entero mayor que 1 devuelve `false`:

| Entrada                               | Resultado |
| ------------------------------------- | --------- |
| `2`, `3`, `5`, `7919`                 | `true`    |
| `1`, `4`, `100`                       | `false`   |
| `0`, `-7`, `2.5`                      | `false`   |
| `'7'`, `null`, `NaN`, `Infinity`      | `false`   |

No hay conversión de tipos: `isPrime('7')` devuelve `false` porque recibe un texto, no un número.

## Cómo funciona

Primero descarta los casos triviales: los valores menores que 2, el 2 y el 3, y los múltiplos de 2 o de 3. Después solo prueba divisores de la forma 6k - 1 y 6k + 1 hasta la raíz cuadrada del número. Todo primo mayor que 3 tiene esa forma, así que el resto de candidatos se puede saltar.

El costo es O(√n) en tiempo y O(1) en memoria.

### Limitaciones

Para enteros mayores que `Number.MAX_SAFE_INTEGER` (2^53 - 1) el resultado no es confiable, porque JavaScript ya no los representa con exactitud. Si necesitas trabajar con números de ese tamaño, usa `BigInt` y un test de primalidad probabilístico como Miller-Rabin.

## Desarrollo

```bash
git clone https://github.com/MILLERMARRU/build-a-prime-number-checker-module.git
cd build-a-prime-number-checker-module
npm test
```

Las pruebas usan el runner nativo de Node (`node:test`), así que no hay nada que instalar. Requieren Node.js 18 o superior.

```text
.
├── index.js             implementación de isPrime
├── test/
│   └── index.test.js    pruebas unitarias
├── package.json
└── LICENSE
```

## Contexto

Este módulo es mi solución al laboratorio [Build a Prime Number Checker Module](https://www.freecodecamp.org/espanol/learn/back-end-development-and-apis-v9/lab-prime-number-checker-module/lab-prime-number-checker-module), del currículo de Back End Development and APIs de freeCodeCamp.

## Licencia

[MIT](LICENSE)
