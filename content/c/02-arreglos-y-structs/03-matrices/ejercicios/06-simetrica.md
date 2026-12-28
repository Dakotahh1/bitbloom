---
title: ¿Es simétrica?
difficulty: media
minutes: 12
tags:
  - matrices
  - punteros
summary: Revisa si una matriz es simétrica y, si no lo es, muestra el primer par de posiciones que no coincide.
hints:
  - Una matriz es simétrica si m[i][j] es igual a m[j][i] para toda fila i y columna j.
  - text: Basta revisar las posiciones sobre la diagonal, con j mayor que i. Cada una se compara con su espejo.
    after: 2
  - text: La función devuelve 1 o 0 con return, y la posición del primer problema a través de los punteros fila y col.
    after: 3
tests:
  - in: |-
      3
      1 2 3
      2 5 4
      3 4 9
    out: |
      Es simétrica
  - in: |-
      3
      1 2 5
      2 5 4
      2 4 9
    out: |
      No es simétrica: (1, 3) vale 5 y (3, 1) vale 2
  - in: |-
      1
      4
    hidden: true
    out: |
      Es simétrica
  - in: |-
      2
      0 1
      2 0
    hidden: true
    out: |
      No es simétrica: (1, 2) vale 1 y (2, 1) vale 2
  - in: |-
      4
      1 2 3 4
      2 1 2 3
      3 2 1 2
      4 3 0 1
    hidden: true
    out: |
      No es simétrica: (3, 4) vale 2 y (4, 3) vale 0
---

Una matriz cuadrada es **simétrica** si es igual a su traspuesta, es decir, si el elemento de la fila `i` y columna `j` es igual al de la fila `j` y columna `i`, para todas las posiciones.

Escribe la función `int es_simetrica(int m[][MAX], int n, int *fila, int *col)`, que devuelve 1 si la matriz es simétrica y 0 si no. Cuando no lo es, deja en `*fila` y `*col` la primera posición sobre la diagonal (recorriendo fila por fila) que no coincide con su espejo.

Lee `n` (entre 1 y 10) y la matriz. Si es simétrica, muestra `Es simétrica`. Si no, muestra las dos posiciones que no coinciden, contando desde 1.

Con la entrada:

```
3
1 2 5
2 5 4
2 4 9
```

La salida es:

```output
No es simétrica: (1, 3) vale 5 y (3, 1) vale 2
```

<!-- plantilla -->
```c
#include <stdio.h>

#define MAX 10

int es_simetrica(int m[][MAX], int n, int *fila, int *col) {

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

int es_simetrica(int m[][MAX], int n, int *fila, int *col) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (m[i][j] != m[j][i]) {
                *fila = i;
                *col = j;
                return 0;
            }
        }
    }
    return 1;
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
    int fila, col;
    if (es_simetrica(m, n, &fila, &col)) {
        printf("Es simétrica\n");
    } else {
        printf("No es simétrica: (%d, %d) vale %d y (%d, %d) vale %d\n",
               fila + 1, col + 1, m[fila][col], col + 1, fila + 1, m[col][fila]);
    }
    return 0;
}
```

<!-- explicacion -->
El ciclo interno parte en `j = i + 1`, así que solo visita las posiciones sobre la diagonal: cada par se compara una sola vez y la diagonal, que siempre coincide consigo misma, se salta. El `return 0` dentro de los dos ciclos los corta de una vez en cuanto aparece la primera diferencia, sin necesidad de una variable que avise a los dos niveles.

<!-- pasos -->
1. Recorre solo las posiciones que están sobre la diagonal.
2. Compara cada una con su espejo: la que tiene la fila y la columna cambiadas.
3. Si alguna no coincide, guarda su posición en las variables apuntadas y responde que no es simétrica.
4. Si todas coinciden, responde que sí.
5. En la función principal, muestra el resultado con las posiciones contadas desde 1.

<!-- ojo -->
Si varias no coinciden, se informa solo la primera, recorriendo fila por fila.
