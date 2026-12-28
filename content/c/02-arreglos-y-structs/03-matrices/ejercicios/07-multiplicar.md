---
title: Multiplicar matrices
difficulty: media
minutes: 15
tags:
  - matrices
  - ciclos anidados
summary: Multiplica dos matrices cuando sus dimensiones lo permiten.
hints:
  - Solo se pueden multiplicar si las columnas de la primera son tantas como las filas de la segunda.
  - text: El elemento (i, j) del resultado es la suma de a[i][k] * b[k][j] para cada k, es decir, la fila i de la primera por la columna j de la segunda.
    after: 2
  - text: Necesitas tres ciclos anidados, uno para i, otro para j y el más interno para k.
    after: 3
tests:
  - in: |-
      2 3
      1 2 3
      4 5 6
      3 2
      7 8
      9 10
      11 12
    out: |
      58 64
      139 154
  - in: |-
      1 2
      1 2
      3 1
      1
      2
      3
    out: |
      No se pueden multiplicar
  - in: |-
      2 2
      1 0
      0 1
      2 2
      5 6
      7 8
    hidden: true
    out: |
      5 6
      7 8
  - in: |-
      1 3
      1 2 3
      3 1
      4
      5
      6
    hidden: true
    out: |
      32
  - in: |-
      3 1
      1
      2
      3
      1 3
      1 2 3
    hidden: true
    out: |
      1 2 3
      2 4 6
      3 6 9
---

Lee dos matrices de enteros. Cada una viene con su cantidad de filas y columnas (entre 1 y 10) y después sus elementos, fila por fila. Si se pueden multiplicar, muestra el producto, con los elementos de cada fila separados por un espacio. Si no, muestra `No se pueden multiplicar`.

El elemento de la fila `i` y columna `j` del producto se obtiene multiplicando la fila `i` de la primera matriz por la columna `j` de la segunda, elemento por elemento, y sumando.

Con la entrada:

```
2 3
1 2 3
4 5 6
3 2
7 8
9 10
11 12
```

La salida es:

```output
58 64
139 154
```

Por ejemplo, 58 es `1·7 + 2·9 + 3·11`.

<!-- plantilla -->
```c
#include <stdio.h>

#define MAX 10

int main(void) {
    int a[MAX][MAX], b[MAX][MAX];
    int f1, c1, f2, c2;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

#define MAX 10

int main(void) {
    int a[MAX][MAX], b[MAX][MAX];
    int f1, c1, f2, c2;
    scanf("%d %d", &f1, &c1);
    for (int i = 0; i < f1; i++) {
        for (int j = 0; j < c1; j++) {
            scanf("%d", &a[i][j]);
        }
    }
    scanf("%d %d", &f2, &c2);
    for (int i = 0; i < f2; i++) {
        for (int j = 0; j < c2; j++) {
            scanf("%d", &b[i][j]);
        }
    }
    if (c1 != f2) {
        printf("No se pueden multiplicar\n");
        return 0;
    }
    for (int i = 0; i < f1; i++) {
        for (int j = 0; j < c2; j++) {
            int suma = 0;
            for (int k = 0; k < c1; k++) {
                suma += a[i][k] * b[k][j];
            }
            if (j > 0) {
                printf(" ");
            }
            printf("%d", suma);
        }
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
El resultado tiene tantas filas como la primera matriz y tantas columnas como la segunda. Los dos ciclos de afuera recorren sus posiciones, y el de adentro hace el producto de una fila por una columna: `k` avanza a la vez por las columnas de `a` y por las filas de `b`, que por eso tienen que ser la misma cantidad. La suma parte en 0 para cada elemento, dentro del ciclo de `j`.

<!-- pasos -->
1. Lee las dos matrices con sus tamaños.
2. Revisa si se pueden multiplicar: las columnas de la primera tienen que ser tantas como las filas de la segunda.
3. Para cada casilla del resultado, recorre a la vez una fila de la primera y una columna de la segunda.
4. Suma los productos de cada pareja y muestra el total.

<!-- ojo -->
Fíjate en los tamaños antes de calcular.
