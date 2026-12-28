---
title: La salida más cercana
difficulty: facil
minutes: 15
tags:
  - grafos implícitos
  - BFS
  - grillas
summary: Recorre un mapa con BFS y encuentra la salida más cercana entre varias.
hints:
  - Haz el BFS de la lección desde S, con la casilla (f, c) numerada f * C + c.
  - text: 'No detengas el recorrido en la primera salida: sigue hasta vaciar la cola para contar todas las casillas alcanzables.'
    after: 2
  - text: Las casillas salen de la cola en orden de distancia, así que la primera E que sale es la más cercana.
    after: 3
tests:
  - in: |-
      5 7
      S..#..E
      .#.#.#.
      .#...#.
      .####..
      E......
    out: |
      Pasos hasta la salida mas cercana: 4
      Casillas alcanzables: 25
  - in: |-
      3 7
      S.#....
      ..#.E..
      ###....
    out: |
      Sin salida
      Casillas alcanzables: 4
  - in: |-
      6 10
      #......E#.
      ...##..#.#
      ..#...#...
      ...E#..###
      ....##S.#.
      ...##.#.##
    out: |
      Pasos hasta la salida mas cercana: 6
      Casillas alcanzables: 33
  - in: |-
      15 20
      #.##..##.#....#####.
      .#.....#..#..##.#.##
      #.............#.....
      ...#..#.#..........#
      ..############....#.
      #..##.....#.###....#
      ##..#..#E..#.##.#.##
      ....S......#....##.#
      #...#..........#....
      .......#....##...##.
      #.#....#....#..#..#.
      .##.....#.##.#...#.#
      .E...#.#.##..#...###
      ......#...#.#.##.##E
      ..#....#.#......#.##
    hidden: true
    out: |
      Pasos hasta la salida mas cercana: 5
      Casillas alcanzables: 173
  - in: |-
      50 50
      ...##....##..#.......#..#....#.#..##.....#..#....#
      ..##.....#.....#.#...#.##...##.###....##...#...#.#
      ..##.#.#......#...........##..#..##.#........#.##.
      #....#..#.....##....E.....#.....#.##.....##.#..#..
      ...##.#.#..#........#...#.....##.........##..###..
      ###.......#.##..#......#......##..###..#...##.#...
      ..#...#..#...##..#.........#.#...##........###....
      ...#....#..#.......#.#....##.#.###................
      .#....#...##...#..#..#......#...#.#.....#.#..#.#.#
      .#.##...#....#..#..#..........#...##.....#...#..#.
      .....#..#....#E....#...##.#...#.#....##.....#.##.#
      ......#.#.##...#.#....##.##............#....#.#...
      ..#.......#..##.##...#.#.#...###.#.##.#...#..##...
      .##.#.........#.#..#..#..#..##..##.....#..#..#....
      ..##..#...#.##.#.#.###.#..#.###........#....#..#..
      ...#...........##.####.......#..........##..#....#
      ...........###...#.#..#.#...#...#.#.##..#....#....
      ...#..............#.#....#......S.......#.....#...
      ##........##..##.#.#.#.....###..##.##.###.#.#.###.
      #..#.#.##...#....#.#.....#.....#.......#......#...
      #..##.#...#..............#...#.#.....#...#.#.#.##.
      .#..#E.........#.....#.......#.##.#.#..#.#..#..#..
      .....#..#...###.#.##.#.#..#.##.#..##.........#....
      ##........#..##....##..#.#.#.#.#.......#.##...#...
      ...#....##.#...#............#...#...##.......#...#
      ......#...#...#..##......#...#.###.....##..#..###.
      .#...#.#.....##.....#.......#..#........#..##.#...
      ..#..#..#....##..#....#..##..#.####.#...#...#..#..
      .#...###...#....#...##.....##..#.....#.#...#...###
      .##...##..#.#.##............###..#.###.....#......
      #.....##.......#..#....#.##..#..#....#.#..#.......
      .#..#..#...###.##..##.#.....#..###.....#......##..
      .#...##..#...#...###.#.#....#....E..#..###...#....
      #.##....#.#.....#......#.#..#..#.#####...##..#.###
      .##..##.###.#.#..#....#....#..####..##.##...#.....
      ...##...#..#.#.#...#...#..#....##....##.###......#
      .............##.#.......###..#.............###.#.#
      ....#.#.#...#.....##...................#....##....
      .#......#...#...#....###.##.......#....#..#.##...#
      ###.#.#.......#..........#.##.#.#....#..#...##.##.
      ...#......#........##...####...#..#....#...#.#.#..
      ..####.##...#...#..#..#....#...####..#...#.#..#...
      ...#..#..#...#....##......#.##.........##..##.#.##
      .##....##.....#..##..#....#.#.....#.......#.......
      #.#...##.#...###........#.##........####...####.#.
      ......#..#..#...#.#.#.#..#.##.#...#....#..#.#...#.
      ....#....###.......#...#...........#...##...#..##.
      ..##......#..##.#.......#......###.......###.#....
      .#...#..........##.....#.#...#.#......#....###.##.
      ..#...#...#......#..#..#....#.........#...#.#.....
    hidden: true
    out: |
      Pasos hasta la salida mas cercana: 22
      Casillas alcanzables: 1622
---

El mapa de un edificio tiene `F` filas y `C` columnas, con hasta 50 de cada una. Cada casilla es `.` si está libre, `#` si es una pared, `S` si es donde estás o `E` si es una salida, y puede haber varias salidas. Te mueves arriba, abajo, a la izquierda o a la derecha, sin atravesar paredes.

Muestra cuántos pasos hay hasta la salida más cercana, o `Sin salida` si no llegas a ninguna. Después muestra cuántas casillas puedes alcanzar, contando la tuya.

Con la entrada:

```
5 7
S..#..E
.#.#.#.
.#...#.
.####..
E......
```

La salida es:

```output
Pasos hasta la salida mas cercana: 4
Casillas alcanzables: 25
```

<!-- plantilla -->
```c
#include <stdio.h>
#include "queue.h"

char mapa[50][52];
int dist[50 * 50];
int ids[50 * 50];

int main(void) {
    int F, C;
    scanf("%d %d", &F, &C);
    int inicio = 0;
    for (int f = 0; f < F; f++) {
        scanf("%51s", mapa[f]);
        for (int c = 0; c < C; c++) {
            if (mapa[f][c] == 'S') {
                inicio = f * C + c;
            }
        }
    }
    int df[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include "queue.h"

char mapa[50][52];
int dist[50 * 50];
int ids[50 * 50];

int main(void) {
    int F, C;
    scanf("%d %d", &F, &C);
    int inicio = 0;
    for (int f = 0; f < F; f++) {
        scanf("%51s", mapa[f]);
        for (int c = 0; c < C; c++) {
            if (mapa[f][c] == 'S') {
                inicio = f * C + c;
            }
        }
    }
    int df[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};
    for (int i = 0; i < F * C; i++) {
        dist[i] = -1;
        ids[i] = i;
    }

    Queue *cola = queue_create();
    dist[inicio] = 0;
    queue_insert(cola, &ids[inicio]);
    int alcanzables = 0;
    int masCerca = -1;
    while (queue_size(cola) > 0) {
        int actual = *(int *) queue_remove(cola);
        int f = actual / C;
        int c = actual % C;
        alcanzables++;
        if (mapa[f][c] == 'E' && masCerca == -1) {
            masCerca = dist[actual];
        }
        for (int k = 0; k < 4; k++) {
            int nf = f + df[k];
            int nc = c + dc[k];
            if (nf < 0 || nf >= F || nc < 0 || nc >= C || mapa[nf][nc] == '#') {
                continue;
            }
            int vecino = nf * C + nc;
            if (dist[vecino] == -1) {
                dist[vecino] = dist[actual] + 1;
                queue_insert(cola, &ids[vecino]);
            }
        }
    }
    queue_destroy(cola);

    if (masCerca == -1) {
        printf("Sin salida\n");
    } else {
        printf("Pasos hasta la salida mas cercana: %d\n", masCerca);
    }
    printf("Casillas alcanzables: %d\n", alcanzables);
    return 0;
}
```

<!-- explicacion -->
BFS saca las casillas de la cola en orden de distancia, así que la primera salida que sale es la más cercana, y no hace falta comparar las distancias de todas. El recorrido sigue hasta vaciar la cola, y cada casilla que sale se cuenta como alcanzable.

Cada casilla entra a la cola una vez y revisa 4 vecinos, así que el recorrido cuesta O(F · C). Los arreglos son globales porque con 2500 casillas ocuparían mucho espacio en la pila.

<!-- pasos -->
1. Numera las casillas y parte con todas sin distancia, salvo la tuya.
2. Haz un recorrido en anchura. Un vecino sirve si está dentro del mapa, no es una pared y no tiene distancia.
3. Cada casilla que sale de la cola cuenta como alcanzable.
4. La primera salida que sale de la cola es la más cercana. Guarda su distancia.
5. Si no apareció ninguna, dilo. Después muestra cuántas casillas contaste.

<!-- ojo -->
Aunque ya hayas encontrado una salida, todavía faltan casillas por contar.
