---
title: El tablero del buscaminas
difficulty: dificil
minutes: 18
tags:
  - matrices
  - vecinos
summary: Reemplaza cada casilla vacía de un tablero por la cantidad de minas que la rodean.
hints:
  - 'Lee cada casilla con scanf(" %c"): el espacio hace que se salte los saltos de línea entre filas.'
  - text: Para contar las minas alrededor de (i, j), recorre las filas de i - 1 a i + 1 y las columnas de j - 1 a j + 1.
    after: 2
  - text: Antes de mirar una casilla vecina, revisa que esté dentro del tablero. En los bordes, algunas de esas posiciones no existen.
    after: 3
tests:
  - in: |-
      3 4
      *...
      ..*.
      ....
    out: |
      *211
      12*1
      0111
  - in: |-
      1 1
      .
    out: |
      0
  - in: |-
      2 2
      **
      **
    hidden: true
    out: |
      **
      **
  - in: |-
      3 3
      ...
      .*.
      ...
    hidden: true
    out: |
      111
      1*1
      111
  - in: |-
      2 5
      *.*.*
      .....
    hidden: true
    out: |
      *2*2*
      12121
---

En el buscaminas, cada casilla sin mina muestra cuántas minas hay en las ocho casillas que la rodean, contando las diagonales. Lee la cantidad de filas y columnas de un tablero (entre 1 y 20) y después el tablero, donde `*` es una mina y `.` una casilla vacía. Muestra el tablero con cada `.` reemplazado por su número; las minas se quedan como `*`.

Con la entrada:

```
3 4
*...
..*.
....
```

La salida es:

```output
*211
12*1
0111
```

<!-- plantilla -->
```c
#include <stdio.h>

#define MAX 20

int main(void) {
    char tablero[MAX][MAX];
    int filas, cols;
    scanf("%d %d", &filas, &cols);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

#define MAX 20

int main(void) {
    char tablero[MAX][MAX];
    int filas, cols;
    scanf("%d %d", &filas, &cols);
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < cols; j++) {
            scanf(" %c", &tablero[i][j]);
        }
    }
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < cols; j++) {
            if (tablero[i][j] == '*') {
                printf("*");
            } else {
                int minas = 0;
                for (int x = i - 1; x <= i + 1; x++) {
                    for (int y = j - 1; y <= j + 1; y++) {
                        if (x >= 0 && x < filas && y >= 0 && y < cols && tablero[x][y] == '*') {
                            minas++;
                        }
                    }
                }
                printf("%d", minas);
            }
        }
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
Las ocho vecinas de `(i, j)` forman un cuadrado de 3 por 3 centrado en ella, así que dos ciclos chicos las recorren todas. La casilla del centro también se visita, pero como no es una mina no suma nada. Las condiciones de borde van antes que `tablero[x][y] == '*'` en el `&&`: si la posición está fuera del tablero, la comparación ni siquiera se evalúa y nunca se lee una casilla que no existe.

<!-- pasos -->
1. Lee el tablero carácter por carácter.
2. Recorre las casillas. Si hay una mina, muéstrala tal cual.
3. Si no, revisa sus ocho vecinas y cuenta las minas.
4. Antes de mirar una vecina, comprueba que esté dentro del tablero.
5. Muestra la cuenta y salta de línea al terminar cada fila.

<!-- ojo -->
Las diagonales también cuentan, y las casillas del borde tienen menos vecinas.

<!-- pregunta -->
```quiz
question: Una casilla vacía está en una esquina del tablero. ¿Cuántas vecinas tiene?
options:
  - "8"
  - "4"
  - "3"
answer: 2
explain: En una esquina solo existen la del lado, la de arriba o la de abajo, y la que está en diagonal.
```
