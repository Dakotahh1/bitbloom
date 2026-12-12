---
title: Arreglos de dos dimensiones
minutes: 14
---

Hay datos que se organizan naturalmente en una tabla: las notas de cada estudiante en cada evaluación, los asientos de una sala, un tablero de juego. Para eso existen las **matrices**, arreglos con filas y columnas.

```c
int notas[3][4];
```

Esto declara una matriz de 3 filas y 4 columnas. Cada casilla se identifica con dos índices: primero la fila y después la columna, ambos partiendo en 0.

```c run
#include <stdio.h>

int main(void) {
    int m[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    printf("Fila 0, columna 2: %d\n", m[0][2]);
    printf("Fila 1, columna 0: %d\n", m[1][0]);
    return 0;
}
```

## Recorrer una matriz

Para pasar por todas las casillas se usan dos ciclos anidados: el externo recorre las filas y el interno las columnas de cada fila.

```c run
#include <stdio.h>

#define FILAS 3
#define COLS 4

int main(void) {
    int tabla[FILAS][COLS];

    for (int i = 0; i < FILAS; i++) {
        for (int j = 0; j < COLS; j++) {
            tabla[i][j] = (i + 1) * (j + 1);
        }
    }

    for (int i = 0; i < FILAS; i++) {
        for (int j = 0; j < COLS; j++) {
            printf("%4d", tabla[i][j]);
        }
        printf("\n");
    }
    return 0;
}
```

El `%4d` reserva 4 espacios para cada número, así las columnas quedan alineadas.

## Recorridos típicos

- **Una fila completa**: dejas fija la fila `i` y recorres `j`.
- **Una columna completa**: dejas fija la columna `j` y recorres `i`.
- **La diagonal principal** (en una matriz cuadrada): las casillas donde `i == j`, es decir, `m[0][0]`, `m[1][1]`, `m[2][2]`...
- **La diagonal secundaria**: las casillas donde `i + j == n - 1`.

```c run
#include <stdio.h>

int main(void) {
    int m[3][3] = {{2, 7, 6}, {9, 5, 1}, {4, 3, 8}};
    int principal = 0, secundaria = 0;
    for (int i = 0; i < 3; i++) {
        principal += m[i][i];
        secundaria += m[i][3 - 1 - i];
    }
    printf("Diagonal principal: %d\n", principal);
    printf("Diagonal secundaria: %d\n", secundaria);
    return 0;
}
```

## Matrices en funciones

Al pasar una matriz a una función, la cantidad de filas puede quedar vacía, pero **la cantidad de columnas es obligatoria**. El compilador la necesita para calcular dónde empieza cada fila en la memoria.

```c
void mostrar(int m[][COLS], int filas) {
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < COLS; j++) {
            printf("%d ", m[i][j]);
        }
        printf("\n");
    }
}
```

Como pasa con los arreglos, la función trabaja sobre la matriz original, no sobre una copia.

> [!TIP]
> Cuando el tamaño se lee desde la entrada, declara la matriz con el máximo posible (por ejemplo `int m[20][20]`) y usa solo las filas y columnas que necesitas.

```quiz
question: En int m[4][5], ¿cuál es la última casilla de la matriz?
options:
  - "m[4][5]"
  - "m[3][4]"
  - "m[5][4]"
answer: 1
explain: "Hay 4 filas (índices 0 a 3) y 5 columnas (índices 0 a 4), así que la última casilla es m[3][4]."
```
