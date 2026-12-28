---
title: Primero los pares
difficulty: media
minutes: 10
tags:
  - qsort
  - criterios
summary: Ordena una lista dejando los pares antes que los impares, y cada grupo de menor a mayor.
hints:
  - La comparación tiene dos criterios. El primero es la paridad, y el segundo, el valor.
  - text: 'Ojo con los negativos: -3 % 2 da -1 en C, no 1. Para saber si un número es impar, pregunta si x % 2 es distinto de 0.'
    after: 2
  - text: Si un número es par y el otro impar, el par va primero sin importar su valor. Solo si tienen la misma paridad se comparan los valores.
    after: 3
tests:
  - in: |-
      8
      5 2 9 4 7 4 1 8
    out: |
      2 4 4 8 1 5 7 9
  - in: |-
      3
      1 3 5
    out: |
      1 3 5
  - in: |-
      5
      -3 -2 0 7 -8
    hidden: true
    out: |
      -8 -2 0 -3 7
  - in: |-
      4
      6 4 2 0
    hidden: true
    out: |
      0 2 4 6
---

Lee una lista de `n` enteros (entre 1 y 100). Ordénala con `qsort` de modo que todos los pares queden antes que todos los impares, y dentro de cada grupo los números vayan de menor a mayor.

Con la entrada:

```
8
5 2 9 4 7 4 1 8
```

La salida es:

```output
2 4 4 8 1 5 7 9
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int pares_primero(const void *a, const void *b) {

}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int pares_primero(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    int x_impar = x % 2 != 0;
    int y_impar = y % 2 != 0;
    if (x_impar != y_impar) {
        return x_impar - y_impar;
    }
    if (x != y) {
        return (x < y) ? -1 : 1;
    }
    return 0;
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    qsort(v, n, sizeof(int), pares_primero);
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", v[i]);
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
`x_impar` vale 1 si el número es impar y 0 si es par. Cuando las paridades difieren, `x_impar - y_impar` es -1 si `x` es el par (va primero) y 1 si es el impar. Solo cuando las dos coinciden se llega a comparar los valores, con el ternario. Preguntar `x % 2 != 0` en vez de `x % 2 == 1` hace que los impares negativos, cuyo resto es -1, se clasifiquen bien.

<!-- pasos -->
1. En la función de comparación, averigua si cada número es par o impar.
2. Si uno es par y el otro no, el par va antes.
3. Si los dos son del mismo tipo, va antes el menor.
4. Ordena la lista una sola vez y muéstrala.

<!-- ojo -->
Los negativos también pueden ser impares, y entonces su resto al dividir por 2 no es 1.

<!-- pregunta -->
```quiz
question: ¿Cómo queda la lista 3 8 1 2?
options:
  - "1 2 3 8"
  - "2 8 1 3"
  - "8 2 3 1"
answer: 1
explain: Van primero los pares, de menor a mayor, y después los impares, también de menor a mayor.
```
