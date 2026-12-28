---
title: Cuadrado mágico
difficulty: media
minutes: 15
tags:
  - matrices
  - diagonales
  - funciones
summary: Revisa si en una matriz cuadrada todas las filas, columnas y diagonales suman lo mismo.
hints:
  - Calcula primero la suma de la primera fila. Esa es la suma que deben tener todas las demás líneas.
  - text: Revisa cada fila, cada columna y las dos diagonales. Si alguna suma distinto, ya no es mágico.
    after: 2
  - text: La diagonal secundaria son las casillas m[i][n - 1 - i].
    after: 3
tests:
  - in: |-
      3
      2 7 6
      9 5 1
      4 3 8
    out: |
      Es mágico, suma 15
  - in: |-
      3
      1 2 3
      4 5 6
      7 8 9
    out: |
      No es mágico
  - in: |-
      4
      16 3 2 13
      5 10 11 8
      9 6 7 12
      4 15 14 1
    hidden: true
    out: |
      Es mágico, suma 34
  - in: |-
      2
      1 1
      1 1
    hidden: true
    out: |
      Es mágico, suma 2
  - in: |-
      3
      2 7 6
      9 5 1
      4 8 3
    hidden: true
    out: |
      No es mágico
---

Un cuadrado mágico es una matriz de `n × n` donde todas las filas, todas las columnas y las dos diagonales suman exactamente lo mismo.

Lee `n` (máximo 10) y la matriz. Si es un cuadrado mágico, muestra `Es mágico, suma N`. Si no, muestra `No es mágico`.

Con la entrada:

```
3
2 7 6
9 5 1
4 3 8
```

La salida es:

```output
Es mágico, suma 15
```

<!-- plantilla -->
```c
#include <stdio.h>

#define MAX 10

int esMagico(int m[][MAX], int n) {

}

int main(void) {
    int m[MAX][MAX];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

#define MAX 10

int esMagico(int m[][MAX], int n) {
    int objetivo = 0;
    for (int j = 0; j < n; j++) {
        objetivo += m[0][j];
    }

    for (int i = 0; i < n; i++) {
        int fila = 0, col = 0;
        for (int j = 0; j < n; j++) {
            fila += m[i][j];
            col += m[j][i];
        }
        if (fila != objetivo || col != objetivo) {
            return 0;
        }
    }

    int d1 = 0, d2 = 0;
    for (int i = 0; i < n; i++) {
        d1 += m[i][i];
        d2 += m[i][n - 1 - i];
    }
    return d1 == objetivo && d2 == objetivo;
}

int main(void) {
    int m[MAX][MAX];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    if (esMagico(m, n)) {
        int suma = 0;
        for (int j = 0; j < n; j++) {
            suma += m[0][j];
        }
        printf("Es mágico, suma %d\n", suma);
    } else {
        printf("No es mágico\n");
    }
    return 0;
}
```

<!-- explicacion -->
La primera fila define la suma objetivo. Dentro del mismo ciclo se suma la fila `i` (`m[i][j]`) y la columna `i` (`m[j][i]`), aprovechando que la matriz es cuadrada. Apenas una línea falla, la función devuelve 0 sin seguir revisando. El parámetro `int m[][MAX]` lleva el número de columnas, como explica la lección.

<!-- pasos -->
1. Suma la primera fila: ese es el valor que tienen que dar todas.
2. Compara con él la suma de cada fila y la de cada columna.
3. Compara también las dos diagonales.
4. Basta con que una sola no coincida para que no sea mágico.

<!-- ojo -->
No alcanza con las filas: también cuentan las columnas y las dos diagonales.
