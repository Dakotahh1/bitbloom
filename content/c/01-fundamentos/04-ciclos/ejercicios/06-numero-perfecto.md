---
title: Perfecto, abundante o deficiente
difficulty: media
minutes: 10
tags:
  - for
  - divisores
summary: Muestra los divisores propios de un número y clasifícalo según cuánto suman.
hints:
  - Un divisor propio de n es un número menor que n que lo divide exacto, es decir, n % d da 0.
  - text: Recorre d desde 1 hasta n - 1. Cuando d divide a n, muéstralo y súmalo.
    after: 2
  - text: Para separar los divisores con espacios sin dejar uno al final, muestra un espacio antes de cada número.
    after: 3
tests:
  - in: '6'
    out: |
      Divisores: 1 2 3
      6 es perfecto
  - in: '12'
    out: |
      Divisores: 1 2 3 4 6
      12 es abundante
  - in: '15'
    hidden: true
    out: |
      Divisores: 1 3 5
      15 es deficiente
  - in: '28'
    hidden: true
    out: |
      Divisores: 1 2 4 7 14
      28 es perfecto
  - in: '1'
    hidden: true
    out: |
      Divisores:
      1 es deficiente
  - in: '97'
    hidden: true
    out: |
      Divisores: 1
      97 es deficiente
---

Los divisores propios de un número son los que lo dividen exacto, sin contar al mismo número. Por ejemplo, los de 6 son 1, 2 y 3. Según cuánto suman, un número es:

- **perfecto**, si la suma es igual al número,
- **abundante**, si la suma es mayor,
- **deficiente**, si la suma es menor.

Lee un entero positivo `n`, muestra sus divisores propios y su clasificación. El número 1 no tiene divisores propios: su línea de divisores queda solo con `Divisores:`.

Con la entrada `6`:

```output
Divisores: 1 2 3
6 es perfecto
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int suma = 0;
    printf("Divisores:");
    for (int d = 1; d < n; d++) {
        if (n % d == 0) {
            printf(" %d", d);
            suma += d;
        }
    }
    printf("\n");
    if (suma == n) {
        printf("%d es perfecto\n", n);
    } else if (suma > n) {
        printf("%d es abundante\n", n);
    } else {
        printf("%d es deficiente\n", n);
    }
    return 0;
}
```

<!-- explicacion -->
El ciclo prueba cada candidato menor que `n` y usa `%` para saber si divide exacto. Mostrar `" %d"`, con el espacio antes, deja la línea bien separada sin un espacio sobrante al final. La suma se va armando en el mismo recorrido, y la clasificación se decide recién cuando el ciclo terminó.

<!-- pasos -->
1. Prueba todos los números desde el 1 hasta el anterior al que leíste.
2. Si uno lo divide exacto, muéstralo y agrégalo a la suma.
3. Al terminar la línea de divisores, salta de línea.
4. Compara la suma con el número y muestra cuál de las tres palabras corresponde.

<!-- ojo -->
El mismo número no cuenta como divisor propio.
