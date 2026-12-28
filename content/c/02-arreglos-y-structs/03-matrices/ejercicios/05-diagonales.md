---
title: Las dos diagonales
difficulty: facil
minutes: 8
tags:
  - matrices
  - diagonales
summary: Suma la diagonal principal y la diagonal secundaria de una matriz cuadrada.
hints:
  - En la diagonal principal la fila y la columna son iguales, m[i][i].
  - text: En la diagonal secundaria, la columna es n - 1 - i. Las dos se pueden sumar en el mismo ciclo.
    after: 2
tests:
  - in: |-
      3
      1 2 3
      4 5 6
      7 8 9
    out: |
      Diagonal principal: 15
      Diagonal secundaria: 15
  - in: |-
      2
      1 2
      3 4
    out: |
      Diagonal principal: 5
      Diagonal secundaria: 5
  - in: |-
      1
      7
    hidden: true
    out: |
      Diagonal principal: 7
      Diagonal secundaria: 7
  - in: |-
      4
      1 0 0 2
      0 3 4 0
      0 5 6 0
      7 0 0 8
    hidden: true
    out: |
      Diagonal principal: 18
      Diagonal secundaria: 18
  - in: |-
      3
      -1 2 0
      4 -5 6
      7 8 -9
    hidden: true
    out: |
      Diagonal principal: -15
      Diagonal secundaria: 2
---

Lee el tamaño `n` de una matriz cuadrada (entre 1 y 10) y sus elementos, fila por fila. Muestra la suma de la diagonal principal, que va de la esquina superior izquierda a la inferior derecha, y la de la diagonal secundaria, que va de la esquina superior derecha a la inferior izquierda.

Con la entrada:

```
3
1 2 3
4 5 6
7 8 9
```

La salida es:

```output
Diagonal principal: 15
Diagonal secundaria: 15
```

<!-- plantilla -->
```c
#include <stdio.h>

#define MAX 10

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

int main(void) {
    int m[MAX][MAX];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &m[i][j]);
        }
    }
    int principal = 0, secundaria = 0;
    for (int i = 0; i < n; i++) {
        principal += m[i][i];
        secundaria += m[i][n - 1 - i];
    }
    printf("Diagonal principal: %d\n", principal);
    printf("Diagonal secundaria: %d\n", secundaria);
    return 0;
}
```

<!-- explicacion -->
Para recorrer una diagonal no hace falta un ciclo doble: basta un índice, porque en cada fila hay un único elemento de cada diagonal. En la principal está en la columna `i`; en la secundaria, contando desde la derecha, en la columna `n - 1 - i`. Cuando `n` es impar, el elemento del centro pertenece a las dos, y se suma en ambas.

<!-- pasos -->
1. Lee la matriz.
2. Recorre las filas una sola vez: en cada una hay un elemento de cada diagonal.
3. En la principal, la columna es igual a la fila. En la secundaria, la columna retrocede mientras la fila avanza.
4. Acumula cada diagonal por separado y muéstralas.

<!-- ojo -->
La diagonal secundaria parte en la esquina superior derecha.
