---
title: Asientos juntos
difficulty: dificil
minutes: 20
tags:
  - matrices
  - búsqueda
summary: Encuentra en una sala de cine la primera fila con k asientos libres seguidos.
hints:
  - Recorre cada fila contando los asientos libres consecutivos. Si encuentras un ocupado, el contador vuelve a 0.
  - text: Cuando el contador llega a k, ya tienes el grupo. El último asiento es la columna actual y el primero es esa columna menos k más 1.
    after: 2
  - text: Las filas y asientos se muestran contando desde 1, así que suma 1 a los índices.
    after: 3
tests:
  - in: |-
      3 6 3
      1 0 0 1 0 0
      0 1 0 0 0 1
      0 0 0 0 0 0
    out: |
      Fila 2, asientos 3 a 5
  - in: |-
      2 4 4
      0 0 1 0
      1 0 0 0
    out: |
      No hay espacio
  - in: |-
      1 5 2
      0 0 0 0 0
    hidden: true
    out: |
      Fila 1, asientos 1 a 2
  - in: |-
      4 5 3
      1 1 1 1 1
      0 0 1 0 0
      1 0 0 0 1
      0 0 0 0 0
    hidden: true
    out: |
      Fila 3, asientos 2 a 4
---

La sala de un cine se representa con una matriz de `f` filas y `c` asientos (máximo 20 cada una), donde `0` es un asiento libre y `1` uno ocupado. La fila 1 es la más cercana a la pantalla.

Un grupo de `k` personas quiere sentarse junto, en asientos consecutivos de la misma fila. Lee `f`, `c` y `k`, y después la matriz. Busca la primera fila, desde la pantalla, que tenga `k` asientos libres seguidos, y dentro de ella el primer grupo desde la izquierda.

Muestra `Fila F, asientos A a B` o `No hay espacio` si ninguna fila sirve.

Con la entrada:

```
3 6 3
1 0 0 1 0 0
0 1 0 0 0 1
0 0 0 0 0 0
```

La salida es:

```output
Fila 2, asientos 3 a 5
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int sala[20][20];
    int f, c, k;
    scanf("%d %d %d", &f, &c, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int sala[20][20];
    int f, c, k;
    scanf("%d %d %d", &f, &c, &k);
    for (int i = 0; i < f; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &sala[i][j]);
        }
    }

    for (int i = 0; i < f; i++) {
        int seguidos = 0;
        for (int j = 0; j < c; j++) {
            if (sala[i][j] == 0) {
                seguidos++;
            } else {
                seguidos = 0;
            }
            if (seguidos == k) {
                printf("Fila %d, asientos %d a %d\n", i + 1, j - k + 2, j + 1);
                return 0;
            }
        }
    }
    printf("No hay espacio\n");
    return 0;
}
```

<!-- explicacion -->
En cada fila, `seguidos` cuenta cuántos asientos libres van en racha. Un asiento ocupado rompe la racha. Cuando llega a `k`, el grupo termina en la columna `j` y empieza en `j - k + 1`; sumando 1 a ambos para contar desde 1 queda `j - k + 2` y `j + 1`. El `return 0` dentro de los ciclos termina el programa apenas se encuentra el primer lugar válido.

<!-- pasos -->
1. Recorre las filas desde la primera y, en cada una, los asientos de izquierda a derecha.
2. Lleva la cuenta de asientos libres seguidos.
3. Cuando aparezca uno ocupado, la cuenta vuelve a cero. También al empezar otra fila.
4. Apenas la cuenta llegue al tamaño del grupo, muestra la fila y los asientos, y termina.
5. Si ninguna fila sirvió, avisa.

<!-- ojo -->
Los asientos tienen que ser seguidos y de la misma fila.
