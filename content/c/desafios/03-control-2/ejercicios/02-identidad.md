---
title: ¿Es la identidad?
difficulty: media
minutes: 20
tags:
  - matrices
summary: Revisa si una matriz cuadrada es la matriz identidad.
tests:
  - in: |-
      3
      1 0 0
      0 1 0
      0 0 1
    out: |
      Es identidad
  - in: |-
      2
      1 0
      1 1
    out: |
      No es identidad
      Primera diferencia: fila 2, columna 1
  - in: |-
      1
      1
    hidden: true
    out: |
      Es identidad
  - in: |-
      3
      1 0 0
      0 2 0
      0 0 1
    hidden: true
    out: |
      No es identidad
      Primera diferencia: fila 2, columna 2
  - in: |-
      4
      1 0 0 0
      0 1 0 0
      0 0 1 0
      0 0 0 1
    hidden: true
    out: |
      Es identidad
---

La matriz identidad tiene unos en la diagonal principal y ceros en todas las demás casillas.

Lee `n` (máximo 10) y una matriz de `n × n`. Muestra `Es identidad` o `No es identidad`. Si no lo es, muestra también la fila y la columna (contando desde 1) de la primera casilla que no cumple, recorriendo por filas.

Con la entrada:

```
2
1 0
1 1
```

La salida es:

```output
No es identidad
Primera diferencia: fila 2, columna 1
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int m[10][10];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int m[10][10];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int esperado = (i == j) ? 1 : 0;
            if (m[i][j] != esperado) {
                printf("No es identidad\n");
                printf("Primera diferencia: fila %d, columna %d\n", i + 1, j + 1);
                return 0;
            }
        }
    }
    printf("Es identidad\n");
    return 0;
}
```

<!-- explicacion -->
Para cada casilla, el valor esperado es 1 si está en la diagonal (`i == j`) y 0 si no. El primer desacuerdo termina el programa con el `return 0`, lo que asegura que se informe la primera diferencia.
