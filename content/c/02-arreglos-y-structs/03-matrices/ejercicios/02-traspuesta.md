---
title: Matriz traspuesta
difficulty: media
minutes: 10
tags:
  - matrices
summary: Muestra la traspuesta de una matriz, donde las filas pasan a ser columnas.
hints:
  - La traspuesta de una matriz de f × c tiene c filas y f columnas. La casilla [i][j] de la traspuesta es la [j][i] de la original.
  - text: No necesitas una segunda matriz. Basta con recorrer la original en otro orden al mostrarla.
    after: 2
tests:
  - in: |-
      2 3
      1 2 3
      4 5 6
    out: |
      1 4
      2 5
      3 6
  - in: |-
      1 1
      9
    out: |
      9
  - in: |-
      3 2
      7 -1
      0 4
      12 8
    hidden: true
    out: |
      7 0 12
      -1 4 8
---

La traspuesta de una matriz se obtiene cambiando filas por columnas: la primera fila pasa a ser la primera columna, y así con todas.

Lee `f` y `c` (máximo 10) y la matriz. Muestra su traspuesta, con los números de cada fila separados por un espacio.

Con la entrada:

```
2 3
1 2 3
4 5 6
```

La salida es:

```output
1 4
2 5
3 6
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int m[10][10];
    int f, c;
    scanf("%d %d", &f, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int m[10][10];
    int f, c;
    scanf("%d %d", &f, &c);
    for (int i = 0; i < f; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    for (int j = 0; j < c; j++) {
        for (int i = 0; i < f; i++) {
            if (i > 0) {
                printf(" ");
            }
            printf("%d", m[i][j]);
        }
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
Mostrar la traspuesta es recorrer la matriz por columnas en vez de por filas: el ciclo externo va por `j` y el interno por `i`. Cada columna de la original se convierte en una línea de la salida.

<!-- pasos -->
1. Lee la matriz como viene.
2. Recórrela al revés de lo normal: por afuera las columnas y por dentro las filas.
3. Cada columna de la original se muestra como una línea.
4. Separa los números con un espacio, sin dejar uno al final.

<!-- ojo -->
Si la matriz no es cuadrada, también cambia la cantidad de líneas.

<!-- pregunta -->
```quiz
question: Las filas son 1 2 3 4 y 5 6 7 8. ¿Cuál es la segunda línea de la traspuesta?
options:
  - "5 6 7 8"
  - "2 6"
  - "3 4"
answer: 1
explain: La segunda línea de la traspuesta es la segunda columna de la original.
```
