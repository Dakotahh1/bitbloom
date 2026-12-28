---
title: Totales de ventas
difficulty: facil
minutes: 10
tags:
  - matrices
  - recorridos
summary: Suma las ventas por sucursal (filas) y por día (columnas) de una matriz.
hints:
  - Para el total de una fila, deja fija la fila y recorre las columnas. Para una columna, al revés.
  - text: Separa los números de la última línea con un espacio, sin espacio al final.
    after: 2
tests:
  - in: |-
      3 4
      10 20 30 40
      5 5 5 5
      0 15 0 15
    out: |
      Sucursal 1: 100
      Sucursal 2: 20
      Sucursal 3: 30
      Por día: 15 40 35 60
  - in: |-
      1 3
      7 8 9
    out: |
      Sucursal 1: 24
      Por día: 7 8 9
  - in: |-
      2 2
      100 -20
      -30 50
    hidden: true
    out: |
      Sucursal 1: 80
      Sucursal 2: 20
      Por día: 70 30
---

Una cadena de cafeterías registra sus ventas en una matriz: cada fila es una sucursal y cada columna es un día. Lee la cantidad de filas `f` y columnas `c` (máximo 10 cada una) y después la matriz.

Muestra el total de cada sucursal y, al final, los totales por día en una sola línea.

Con la entrada:

```
3 4
10 20 30 40
5 5 5 5
0 15 0 15
```

La salida es:

```output
Sucursal 1: 100
Sucursal 2: 20
Sucursal 3: 30
Por día: 15 40 35 60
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

    for (int i = 0; i < f; i++) {
        int total = 0;
        for (int j = 0; j < c; j++) {
            total += m[i][j];
        }
        printf("Sucursal %d: %d\n", i + 1, total);
    }

    printf("Por día:");
    for (int j = 0; j < c; j++) {
        int total = 0;
        for (int i = 0; i < f; i++) {
            total += m[i][j];
        }
        printf(" %d", total);
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
Los dos recorridos son iguales salvo por el orden de los ciclos. Para sumar una fila, el ciclo externo va por las filas; para sumar una columna, el externo va por las columnas. El total se reinicia en 0 al comienzo de cada fila o columna.

<!-- pasos -->
1. Lee la matriz completa, fila por fila.
2. Para cada fila, parte con un total en cero, suma sus columnas y muestra la sucursal.
3. Para los días, cambia los papeles: deja fija la columna y suma sus filas.
4. Muestra todos los totales por día en una sola línea.

<!-- ojo -->
Las sucursales se numeran desde 1, y los totales por día van todos en la última línea.
