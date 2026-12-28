---
title: La llave
difficulty: media
minutes: 25
tags:
  - grafos implícitos
  - BFS
  - estados
summary: Encuentra el camino más corto en un laberinto con puertas que se abren con una llave.
hints:
  - 'La casilla sola no basta como estado: llegar a una casilla con la llave no es lo mismo que llegar sin ella. El estado es el par (casilla, llave), numerado casilla * 2 + llave.'
  - text: Al moverte, no puedes entrar a una P si no tienes la llave. Si entras a una K, el estado nuevo tiene la llave.
    after: 2
  - text: El recorrido termina cuando sale de la cola un estado cuya casilla es la E, con o sin llave.
    after: 3
tests:
  - in: |-
      5 7
      S.#...E
      ..#.#P#
      .K#.#..
      ..P.#..
      ###....
    out: |
      Pasos: 12
  - in: |-
      6 9
      .##K.....
      .P.#...#.
      ......##.
      PS##.P..#
      ..E#..#..
      .......#.
    out: |
      Pasos: 2
  - in: |-
      12 16
      #..#E.#.#..#...P
      ...P#.#...#.##.#
      ...#.#..#.#..##.
      .#...##...#..P..
      ..#...#...##..#.
      #S.#...........#
      #..K...#.##.....
      .#.#....#.....#P
      ..#.#..#.P.#.#..
      ..#..#.........#
      ...P.###...#..P.
      .....#...##..K.#
    hidden: true
    out: |
      Sin salida
  - in: |-
      25 30
      .###.#..#PP.#...P.###..#..P...
      .#....#....#...#.P............
      P....####.#..##.P.E....#.#....
      ...#.#....##.#...#.P..#.......
      P....##.##..#...#.....P#.....#
      ..#....#..##.#.#P.#.#...#.##P.
      .#.#...##....#..#...##..#..#..
      .......#..P.###......#.#...###
      ..#..#.###.#.#.###..#.#..P....
      ..#...#.##.....#.#..##..#.#P..
      #..#..P####....##.....P#...#..
      #..#..#.#..#P..#.#...#.#......
      .#..#.#...#.......####...#..#.
      ..#..#.#.##.........#.#P...#.#
      ..##.#.....#.#...#.K##..#.#..#
      ....#....##..........P#.......
      #..#...P.P##.....P....#.......
      .#.#..#.#.P....#..#..#.....#..
      ......#..#....#...........#.#.
      .......#.#.##...#..#.##.....#.
      .##..##.#..#..##..PP......P..#
      #.#...#..#S......#...#...#.#..
      .#.....##.....##...#..#.....##
      ..P...#P#.#.......#..#........
      ..#.P#.##.#..###...#.......#..
    hidden: true
    out: |
      Pasos: 45
  - in: |-
      40 40
      ..#....###.....#.##.#.#..#.....#..#.....
      #.#####PP....P.P..#.#.P......#...#.....#
      ....#.....#....#P.#..####..##P.......#.#
      .#...P.#.......###.PP..##.P.##..P..#...#
      ...#.P..#...#...........#.....##.......#
      ....#....##...##.....##..#.##P.....#.##.
      ....#......#P.......P.#..#.#.#.#.#....#.
      ...###....#..#..##.............#......##
      #.P.#.###.##......#..P.#..#.....P.###.##
      ...###..#...##..P##.##....P...#...####..
      .P.##.#.#.#.#...##..##P.......#.#...##P#
      .#.....P.##...#.#.#..#....#..##.#..#.#..
      .#..#..P..#..#.P..#...##...###...#...#..
      .....#..#.....#P.......#....#..P...#....
      ##.#..##.#..#..#.........#.......#.##P#P
      .......#.....#.###....#..#.....#.###..#.
      #...##...#..#...#..#..#...#..#....#P####
      .P..#....##.#.....P...........#..P#..#..
      P...###.............#...#.#....#........
      .###.......##..#P.##.####.#....PP.#.#...
      .....#.....#..#....#.#..##.##.#.....P...
      .##.#.#.#.##....#.........###.........#.
      .#..###.#.#....#....#..##....#........#.
      .##.#..#..#.#.##.#......###.#.PP...P#...
      ..P.P#.PP.#..#....#####.#.#P...#..#..##.
      #..##....#.#.#####.....#.#....#.......##
      #.....#.#.#P.#...P..#......#.#...##..#S#
      E.#.P.#.#..###.###.....#...###.P..#P#...
      .#.#..##..........##.#..#..##..##....P.P
      .....#.......#.......##..#......K.......
      .##...#....P...#..#..#.#......#P........
      .#.###...##.....#..##.#...#....##.#.#...
      ..#..#....#..P##..#...##.#...#...#...#..
      #.#.#..P.###...#.##.##...#.........#....
      ...........##...#.#.......#.##...#......
      .#######.#..#..#....##..#.#...#.#...##.#
      .#.#..#....##..#..#.....K.##.#P...##.##.
      .#...##.#..###.###......#....#.#.#..##.#
      ..#.#.###..##........#P.##.#.P#P..#.....
      ........#...#...#....#.#..#P..#...#....#
    hidden: true
    out: |
      Pasos: 59
---

Este laberinto, de hasta 40 por 40, tiene además puertas (`P`) que solo se pueden cruzar si ya recogiste una llave (`K`). Basta con pasar por una casilla con llave para tenerla, y la llave abre todas las puertas sin gastarse.

Te mueves arriba, abajo, a la izquierda o a la derecha. Muestra la menor cantidad de pasos para ir de `S` a `E`, o `Sin salida` si no se puede.

Con la entrada:

```
5 7
S.#...E
..#.#P#
.K#.#..
..P.#..
###....
```

La salida es:

```output
Pasos: 12
```

La columna de paredes solo se cruza por las puertas, así que primero hay que ir a buscar la llave, abajo a la izquierda.

<!-- plantilla -->
```c
#include <stdio.h>
#include "queue.h"

char mapa[40][42];
int dist[40 * 40 * 2];
int ids[40 * 40 * 2];

int main(void) {
    int F, C;
    scanf("%d %d", &F, &C);
    int inicio = 0;
    for (int f = 0; f < F; f++) {
        scanf("%41s", mapa[f]);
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

char mapa[40][42];
int dist[40 * 40 * 2];
int ids[40 * 40 * 2];

int main(void) {
    int F, C;
    scanf("%d %d", &F, &C);
    int inicio = 0;
    for (int f = 0; f < F; f++) {
        scanf("%41s", mapa[f]);
        for (int c = 0; c < C; c++) {
            if (mapa[f][c] == 'S') {
                inicio = f * C + c;
            }
        }
    }
    int df[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};
    /* El estado (casilla, llave) se numera casilla * 2 + llave. */
    for (int e = 0; e < F * C * 2; e++) {
        dist[e] = -1;
        ids[e] = e;
    }

    Queue *cola = queue_create();
    dist[inicio * 2] = 0;
    queue_insert(cola, &ids[inicio * 2]);
    int respuesta = -1;
    while (queue_size(cola) > 0) {
        int estado = *(int *) queue_remove(cola);
        int casilla = estado / 2;
        int llave = estado % 2;
        int f = casilla / C;
        int c = casilla % C;
        if (mapa[f][c] == 'E') {
            respuesta = dist[estado];
            break;
        }
        for (int k = 0; k < 4; k++) {
            int nf = f + df[k];
            int nc = c + dc[k];
            if (nf < 0 || nf >= F || nc < 0 || nc >= C || mapa[nf][nc] == '#') {
                continue;
            }
            if (mapa[nf][nc] == 'P' && !llave) {
                continue;
            }
            int nuevaLlave = llave;
            if (mapa[nf][nc] == 'K') {
                nuevaLlave = 1;
            }
            int otro = (nf * C + nc) * 2 + nuevaLlave;
            if (dist[otro] == -1) {
                dist[otro] = dist[estado] + 1;
                queue_insert(cola, &ids[otro]);
            }
        }
    }
    queue_destroy(cola);

    if (respuesta == -1) {
        printf("Sin salida\n");
    } else {
        printf("Pasos: %d\n", respuesta);
    }
    return 0;
}
```

<!-- explicacion -->
Si el estado fuera solo la casilla, un BFS que pasa por la llave no podría volver por casillas que ya visitó sin ella, y perdería caminos. Con el par (casilla, llave), cada casilla aparece dos veces en el grafo implícito: una en el mundo sin llave y otra en el mundo con llave, y recoger la llave es una arista que pasa de un mundo al otro.

Este es el truco central de los grafos implícitos: el estado debe guardar todo lo que influye en lo que puedes hacer después. Hay 2 · F · C estados, y BFS cuesta O(F · C).

<!-- pasos -->
1. Un estado es la casilla donde estás y si ya tienes la llave. Hay dos por cada casilla.
2. Haz un recorrido en anchura sobre esos estados. Partes sin la llave.
3. Al moverte, descarta las paredes, y también las puertas si no la tienes.
4. Si la casilla nueva trae una llave, el estado siguiente es con ella.
5. La primera vez que la salida sale de la cola, su distancia es la respuesta.

<!-- ojo -->
Puedes volver a pasar por donde ya estuviste, y a veces hace falta.

<!-- pregunta -->
```quiz
question: "El mapa tiene una sola fila: K.SPE. ¿Cuántos pasos hay hasta la salida?"
options:
  - "2"
  - "4"
  - "6"
answer: 2
explain: Son 2 pasos hacia la llave y 4 desde ella hasta la salida, cruzando la puerta.
```
