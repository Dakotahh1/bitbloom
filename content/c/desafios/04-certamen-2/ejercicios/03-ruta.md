---
title: La ruta del repartidor
difficulty: dificil
minutes: 30
tags:
  - matrices
  - arreglos
summary: Calcula el largo de una ruta usando una matriz de distancias entre ciudades.
tests:
  - in: |-
      4
      0 12 0 30
      12 0 8 0
      0 8 0 15
      30 0 15 0
      4
      1 2 3 4
    out: |
      Total: 35 km
  - in: |-
      4
      0 12 0 30
      12 0 8 0
      0 8 0 15
      30 0 15 0
      3
      1 3 4
    out: |
      Sin camino entre 1 y 3
  - in: |-
      3
      0 5 9
      5 0 4
      9 4 0
      5
      1 2 3 1 3
    hidden: true
    out: |
      Total: 27 km
  - in: |-
      2
      0 7
      7 0
      1
      2
    hidden: true
    out: |
      Total: 0 km
---

Las distancias entre `n` ciudades (máximo 20) están en una matriz de `n × n`: la casilla de la fila `i` y columna `j` tiene los kilómetros del camino directo entre la ciudad `i` y la `j`, o 0 si no hay camino directo. La matriz es simétrica y la diagonal es 0.

Lee `n`, la matriz, la cantidad de ciudades `k` de una ruta y las `k` ciudades en orden (numeradas desde 1; no se repite una ciudad dos veces seguidas). Si todos los tramos tienen camino directo, muestra el total de kilómetros. Si algún tramo no tiene camino, muestra `Sin camino entre A y B` para el primero de esos tramos.

Con la entrada:

```
4
0 12 0 30
12 0 8 0
0 8 0 15
30 0 15 0
4
1 2 3 4
```

La ruta recorre 12 + 8 + 15 kilómetros:

```output
Total: 35 km
```

Con la misma matriz y la ruta `1 3 4` (es decir, `3` y luego `1 3 4` en las dos últimas líneas):

```output
Sin camino entre 1 y 3
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int dist[20][20];
    int ruta[100];
    int n, k;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int dist[20][20];
    int ruta[100];
    int n, k;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &dist[i][j]);
        }
    }
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        scanf("%d", &ruta[i]);
    }

    int total = 0;
    for (int i = 1; i < k; i++) {
        int desde = ruta[i - 1] - 1;
        int hasta = ruta[i] - 1;
        if (dist[desde][hasta] == 0) {
            printf("Sin camino entre %d y %d\n", ruta[i - 1], ruta[i]);
            return 0;
        }
        total += dist[desde][hasta];
    }
    printf("Total: %d km\n", total);
    return 0;
}
```

<!-- explicacion -->
Cada tramo de la ruta es un par de ciudades consecutivas, y su distancia se lee directo de la matriz restando 1 a los números para obtener los índices. Una ruta de una sola ciudad no tiene tramos y su total es 0.
