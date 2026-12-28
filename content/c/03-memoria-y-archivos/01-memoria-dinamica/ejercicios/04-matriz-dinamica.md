---
title: Matriz a la medida
difficulty: dificil
minutes: 20
tags:
  - malloc
  - matrices
  - doble puntero
summary: Crea una matriz dinámica como un arreglo de filas, calcula el máximo de cada fila y libera todo correctamente.
hints:
  - 'Una matriz dinámica es un arreglo de punteros, donde cada puntero es una fila: int **m = malloc(f * sizeof(int *));'
  - text: Después, para cada fila i, pide memoria para sus c columnas con m[i] = malloc(c * sizeof(int)). Con eso, m[i][j] funciona igual que en una matriz normal.
    after: 2
  - text: Para liberar, primero libera cada fila y al final el arreglo de punteros. Al revés perderías las direcciones de las filas.
    after: 3
tests:
  - in: |-
      3 4
      1 8 3 2
      -5 -2 -9 -1
      7 7 0 4
    out: |
      Fila 1: 8
      Fila 2: -1
      Fila 3: 7
      Mayor en la fila 1
  - in: |-
      1 1
      42
    out: |
      Fila 1: 42
      Mayor en la fila 1
  - in: |-
      2 5
      3 1 4 1 5
      9 2 6 5 3
    hidden: true
    out: |
      Fila 1: 5
      Fila 2: 9
      Mayor en la fila 2
---

Lee la cantidad de filas `f` y columnas `c` (pueden ser grandes, hasta 1000) y después la matriz. Créala en memoria dinámica como un arreglo de `f` punteros, donde cada uno apunta a una fila de `c` enteros.

Muestra el mayor valor de cada fila y, al final, en qué fila está el mayor de toda la matriz (contando desde 1; si se repite, la primera). Libera toda la memoria antes de terminar.

Con la entrada:

```
3 4
1 8 3 2
-5 -2 -9 -1
7 7 0 4
```

La salida es:

```output
Fila 1: 8
Fila 2: -1
Fila 3: 7
Mayor en la fila 1
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int f, c;
    scanf("%d %d", &f, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

void liberarMatriz(int **m, int f) {
    for (int i = 0; i < f; i++) {
        free(m[i]);
    }
    free(m);
}

int **crearMatriz(int f, int c) {
    int **m = malloc(f * sizeof(int *));
    if (m == NULL) return NULL;
    for (int i = 0; i < f; i++) {
        m[i] = malloc(c * sizeof(int));
        if (m[i] == NULL) {
            liberarMatriz(m, i);
            return NULL;
        }
    }
    return m;
}

int main(void) {
    int f, c;
    scanf("%d %d", &f, &c);
    int **m = crearMatriz(f, c);
    if (m == NULL) return 1;

    for (int i = 0; i < f; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    int filaMayor = 0, mayorTotal = m[0][0];
    for (int i = 0; i < f; i++) {
        int mayor = m[i][0];
        for (int j = 1; j < c; j++) {
            if (m[i][j] > mayor) {
                mayor = m[i][j];
            }
        }
        printf("Fila %d: %d\n", i + 1, mayor);
        if (mayor > mayorTotal) {
            mayorTotal = mayor;
            filaMayor = i;
        }
    }
    printf("Mayor en la fila %d\n", filaMayor + 1);

    liberarMatriz(m, f);
    return 0;
}
```

<!-- explicacion -->
`int **m` es un puntero a punteros: `m[i]` es la dirección de la fila `i`, y `m[i][j]` es el entero de esa fila en la columna `j`. Cada fila es un bloque aparte, así que hay `f + 1` llamadas a `malloc` y otras tantas a `free`. Separar la creación y la liberación en funciones deja el `main` más limpio y evita olvidar alguna fila. Si falta memoria a mitad de camino, `liberarMatriz(m, i)` libera las `i` filas que ya se habían pedido.

<!-- pasos -->
1. Pide memoria para los punteros, uno por fila.
2. Para cada fila, pide memoria para sus enteros.
3. Lee los datos y úsala como una matriz normal.
4. En cada fila, busca el mayor partiendo con su primer elemento, y recuerda en qué fila está el más grande de todos.
5. Libera cada fila y, al final, el arreglo de punteros.

<!-- ojo -->
Una fila puede tener solo negativos, y si el mayor de todos se repite gana la primera fila.

<!-- pregunta -->
```quiz
question: Una fila es -5 -2 -9. ¿Qué se muestra para ella?
options:
  - "0"
  - "-2"
  - "-9"
answer: 1
explain: El mayor es el que está más cerca de cero. Si partes la búsqueda en 0, nunca lo encuentras.
```
