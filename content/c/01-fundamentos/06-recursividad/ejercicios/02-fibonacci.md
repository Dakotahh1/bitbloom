---
title: Fibonacci
difficulty: media
minutes: 10
tags:
  - recursividad
summary: Calcula el término n de la sucesión de Fibonacci con una función recursiva.
hints:
  - 'La definición ya es recursiva: fib(n) = fib(n - 1) + fib(n - 2).'
  - text: Necesitas dos casos base, porque la fórmula usa los dos anteriores. fib(0) = 0 y fib(1) = 1.
    after: 2
tests:
  - in: '10'
    out: |
      55
  - in: '0'
    out: |
      0
  - in: '1'
    hidden: true
    out: |
      1
  - in: '25'
    hidden: true
    out: |
      75025
---

En la sucesión de Fibonacci, cada término es la suma de los dos anteriores. Empieza así: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55...

Formalmente, `fib(0) = 0`, `fib(1) = 1` y `fib(n) = fib(n - 1) + fib(n - 2)` para `n >= 2`.

Escribe la función recursiva `int fib(int n)`. Lee `n` (entre 0 y 30) y muestra `fib(n)`.

Con la entrada `10`:

```output
55
```

<!-- plantilla -->
```c
#include <stdio.h>

int fib(int n) {

}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", fib(n));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int fib(int n) {
    if (n <= 1) {
        return n;
    }
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", fib(n));
    return 0;
}
```

<!-- explicacion -->
Los dos casos base se pueden escribir juntos, porque `fib(0)` es 0 y `fib(1)` es 1: en ambos la respuesta es el mismo `n`. Esta versión es elegante pero lenta para valores grandes, porque calcula los mismos términos muchas veces: `fib(30)` hace más de un millón de llamadas. Con un ciclo se resuelve en 30 pasos.

<!-- pasos -->
1. Escribe la respuesta directa para los dos primeros términos.
2. Para los demás, pide los dos términos anteriores a la misma función y súmalos.
3. En la función principal, lee el número y muestra lo que devuelve.

<!-- ojo -->
Los términos se cuentan desde el cero, no desde el uno.
