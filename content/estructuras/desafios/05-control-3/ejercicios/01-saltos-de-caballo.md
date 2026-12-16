---
title: Saltos de caballo
difficulty: facil
minutes: 15
tags:
  - grafos implícitos
  - BFS
tests:
  - in: |-
      8 4
      a1 h8
      b1 c3
      d4 d5
      h1 h1
    out: |
      Movidas de a1 a h8: 6
      Movidas de b1 a c3: 1
      Movidas de d4 a d5: 3
      Movidas de h1 a h1: 0
  - in: |-
      3 3
      a1 c3
      a1 b2
      b2 b2
    out: |
      Movidas de a1 a c3: 4
      No se puede ir de a1 a b2
      Movidas de b2 a b2: 0
  - in: |-
      4 8
      b3 b3
      b1 b2
      d1 c4
      d2 d2
      c3 a3
      a3 a1
      a1 d4
      a1 b2
    hidden: true
    out: |
      Movidas de b3 a b3: 0
      Movidas de b1 a b2: 3
      Movidas de d1 a c4: 2
      Movidas de d2 a d2: 0
      Movidas de c3 a a3: 2
      Movidas de a3 a a1: 2
      Movidas de a1 a d4: 2
      Movidas de a1 a b2: 4
  - in: |-
      8 8
      c8 d4
      c2 c2
      a5 f7
      f5 d1
      c4 b7
      f4 c4
      a3 d3
      a5 c7
    hidden: true
    out: |
      Movidas de c8 a d4: 3
      Movidas de c2 a c2: 0
      Movidas de a5 a f7: 3
      Movidas de f5 a d1: 2
      Movidas de c4 a b7: 2
      Movidas de f4 a c4: 3
      Movidas de a3 a d3: 3
      Movidas de a5 a c7: 4
  - in: |-
      1 1
      a1 a1
    hidden: true
    out: |
      Movidas de a1 a a1: 0
---

En un tablero de `N` por `N`, con `N` entre 1 y 8, las columnas se nombran con letras desde la `a` y las filas con números desde el `1`, así que `a1` es la casilla de abajo a la izquierda. El caballo se mueve en L: dos casillas en una dirección y una en la dirección perpendicular, sin salirse del tablero.

La entrada trae `N` y `q`, y después `q` consultas con dos casillas. Para cada consulta, muestra la menor cantidad de movidas del caballo para ir de la primera casilla a la segunda, o `No se puede ir de x a y` si no puede llegar.

Con la entrada:

```
8 4
a1 h8
b1 c3
d4 d5
h1 h1
```

La salida es:

```output
Movidas de a1 a h8: 6
Movidas de b1 a c3: 1
Movidas de d4 a d5: 3
Movidas de h1 a h1: 0
```

<!-- plantilla -->
```c
#include <stdio.h>
#include "queue.h"

int main(void) {
    int N, q;
    scanf("%d %d", &N, &q);
    for (int j = 0; j < q; j++) {
        char a[3], b[3];
        scanf("%2s %2s", a, b);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include "queue.h"

int main(void) {
    int N, q;
    scanf("%d %d", &N, &q);
    int ids[64];
    for (int i = 0; i < N * N; i++) {
        ids[i] = i;
    }
    int df[8] = {-2, -2, -1, -1, 1, 1, 2, 2};
    int dc[8] = {-1, 1, -2, 2, -2, 2, -1, 1};

    for (int j = 0; j < q; j++) {
        char a[3], b[3];
        scanf("%2s %2s", a, b);
        int inicio = (a[1] - '1') * N + (a[0] - 'a');
        int meta = (b[1] - '1') * N + (b[0] - 'a');
        int dist[64];
        for (int i = 0; i < N * N; i++) {
            dist[i] = -1;
        }
        Queue *cola = queue_create();
        dist[inicio] = 0;
        queue_insert(cola, &ids[inicio]);
        while (queue_size(cola) > 0) {
            int actual = *(int *) queue_remove(cola);
            int f = actual / N;
            int c = actual % N;
            for (int k = 0; k < 8; k++) {
                int nf = f + df[k];
                int nc = c + dc[k];
                if (nf < 0 || nf >= N || nc < 0 || nc >= N) {
                    continue;
                }
                if (dist[nf * N + nc] == -1) {
                    dist[nf * N + nc] = dist[actual] + 1;
                    queue_insert(cola, &ids[nf * N + nc]);
                }
            }
        }
        queue_destroy(cola);
        if (dist[meta] == -1) {
            printf("No se puede ir de %s a %s\n", a, b);
        } else {
            printf("Movidas de %s a %s: %d\n", a, b, dist[meta]);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Cada casilla es un estado y cada salto es una acción, así que BFS desde la casilla de partida da la menor cantidad de movidas. La casilla de la fila `f` y la columna `c` se numera `f * N + c`, y los 8 saltos se revisan con dos arreglos de desplazamientos, igual que los 4 movimientos de un laberinto.

En un tablero de 3 por 3, el caballo no puede salir de la casilla central ni llegar a ella, así que esa consulta no tiene respuesta. Con un tablero de 1 por 1, la única consulta posible es de `a1` a `a1`, con 0 movidas.
