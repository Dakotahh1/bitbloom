---
title: Producto punto
difficulty: facil
minutes: 8
tags:
  - arreglos
  - acumulador
summary: Lee dos vectores del mismo largo y calcula su producto punto.
hints:
  - Guarda cada vector en su propio arreglo con un for.
  - text: El producto punto es la suma de a[i] * b[i] para cada posición i. Recorre las dos listas con el mismo índice.
    after: 2
tests:
  - in: |-
      3
      1 2 3
      4 5 6
    out: |
      Producto punto: 32
  - in: |-
      1
      -5
      7
    out: |
      Producto punto: -35
  - in: |-
      4
      1 0 -1 2
      3 3 3 3
    hidden: true
    out: |
      Producto punto: 6
  - in: |-
      5
      10 20 30 40 50
      1 1 1 1 1
    hidden: true
    out: |
      Producto punto: 150
---

El producto punto de dos vectores del mismo largo se obtiene multiplicando los elementos que están en la misma posición y sumando todos esos productos. Por ejemplo, para `(1, 2, 3)` y `(4, 5, 6)` es `1·4 + 2·5 + 3·6 = 32`.

Lee el largo `n` (entre 1 y 100) y después los `n` elementos de cada vector. Muestra su producto punto.

Con la entrada:

```
3
1 2 3
4 5 6
```

La salida es:

```output
Producto punto: 32
```

<!-- plantilla -->
```c
#include <stdio.h>

#define MAX 100

int main(void) {
    int a[MAX], b[MAX];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

#define MAX 100

int main(void) {
    int a[MAX], b[MAX];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &b[i]);
    }
    int producto = 0;
    for (int i = 0; i < n; i++) {
        producto += a[i] * b[i];
    }
    printf("Producto punto: %d\n", producto);
    return 0;
}
```

<!-- explicacion -->
Los dos vectores llegan uno después del otro, así que hay que guardar el primero completo antes de leer el segundo. Después, un solo ciclo recorre las dos listas con el mismo índice: `a[i]` y `b[i]` son siempre los elementos de la misma posición.

<!-- pasos -->
1. Lee el largo y después los dos vectores, cada uno en su arreglo.
2. Recorre las posiciones y multiplica los dos elementos de cada una.
3. Acumula esos productos y muestra el total.

<!-- ojo -->
Primero viene un vector completo y después el otro: no llegan de a pares.
