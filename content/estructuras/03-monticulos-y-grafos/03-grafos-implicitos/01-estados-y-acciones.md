---
title: Estados y acciones
minutes: 16
---

Muchos problemas son grafos aunque nadie los dibuje. Los nodos son los **estados** posibles de una situación, y las aristas son las **acciones** que llevan de un estado a otro. Un grafo así se llama **implícito**: no se guarda en listas ni en una matriz, sino que los vecinos de cada estado se calculan cuando hacen falta.

Con un grafo implícito, todo lo que aprendiste sigue sirviendo. Si cada acción cuesta lo mismo, BFS encuentra la menor cantidad de acciones para llegar de un estado a otro.

## Un laberinto

En un laberinto, cada casilla libre es un estado, y las acciones son moverse arriba, abajo, a la izquierda o a la derecha. La casilla de la fila `f` y la columna `c` se numera `f * C + c`, así que los arreglos de BFS funcionan igual que con un grafo de nodos numerados:

```c run
#include <stdio.h>
#include "queue.h"

#define F 5
#define C 9

int main(void) {
    char mapa[F][C + 1] = {
        "S...#....",
        ".##.#.##.",
        ".#..#..#.",
        ".#.##.##.",
        ".#......E",
    };
    int df[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};
    int dist[F * C], padre[F * C], ids[F * C];
    int inicio = 0, salida = 0;
    for (int i = 0; i < F * C; i++) {
        dist[i] = -1;
        padre[i] = -1;
        ids[i] = i;
        if (mapa[i / C][i % C] == 'S') {
            inicio = i;
        } else if (mapa[i / C][i % C] == 'E') {
            salida = i;
        }
    }

    Queue *cola = queue_create();
    dist[inicio] = 0;
    queue_insert(cola, &ids[inicio]);
    while (queue_size(cola) > 0) {
        int actual = *(int *) queue_remove(cola);
        int f = actual / C;
        int c = actual % C;
        for (int k = 0; k < 4; k++) {
            int nf = f + df[k];
            int nc = c + dc[k];
            if (nf < 0 || nf >= F || nc < 0 || nc >= C || mapa[nf][nc] == '#') {
                continue;
            }
            int vecino = nf * C + nc;
            if (dist[vecino] == -1) {
                dist[vecino] = dist[actual] + 1;
                padre[vecino] = actual;
                queue_insert(cola, &ids[vecino]);
            }
        }
    }
    queue_destroy(cola);

    printf("Pasos hasta la salida: %d\n", dist[salida]);
    for (int v = padre[salida]; v != inicio; v = padre[v]) {
        mapa[v / C][v % C] = '*';
    }
    for (int f = 0; f < F; f++) {
        printf("%s\n", mapa[f]);
    }
    return 0;
}
```

```output
Pasos hasta la salida: 14
S***#....
.##*#.##.
.#**#..#.
.#*##.##.
.#******E
```

Los arreglos `df` y `dc` dicen cuánto cambian la fila y la columna con cada movimiento, y así los cuatro vecinos se revisan con un solo ciclo. Un vecino se descarta si se sale del mapa o es una pared. Como en el BFS de la lección anterior, `padre` permite marcar el camino desde la salida hacia atrás.

El BFS también explora la columna de la izquierda, que no lleva a ninguna parte, pero cuando llega a la salida, lo hace por el camino más corto.

```pip
idea: Con `f * C + c`, una casilla pasa a ser un número. Con la división y el resto por `C` recuperas la fila y la columna.
question: En un mapa de 9 columnas, ¿dónde está la casilla número 20?
options:
  - Fila 2, columna 2
  - Fila 2, columna 0
  - Fila 9, columna 2
answer: 0
explain: "20 / 9 es 2, y el resto es 2. Al revés: 2 * 9 + 2 = 20."
```

```quiz
question: En un mapa de F filas y C columnas sin paredes, ¿cuántos estados y cuántas aristas tiene el grafo implícito, aproximadamente?
options:
  - F + C estados y F * C aristas.
  - F * C estados y cerca de 2 * F * C aristas, porque cada casilla tiene a lo más 4 vecinos y cada arista une a dos.
  - F * C estados y (F * C)² aristas.
  - Depende del punto de partida.
answer: 1
explain: Cada casilla es un estado. Cada una tiene hasta 4 vecinos, y como cada arista se cuenta desde sus dos extremos, quedan cerca de 2 * F * C aristas. BFS cuesta O(F * C).
```

## Dos jarras

Tienes una jarra de 3 litros, otra de 5 y una llave de agua, y necesitas medir exactamente 4 litros. Puedes llenar una jarra, vaciarla o pasar agua de una a la otra hasta que la primera quede vacía o la segunda llena.

Un estado es el par `(a, b)` con los litros de cada jarra, y cada una de las 6 acciones lleva a otro estado. Hay solo 4 · 6 = 24 estados, así que cada uno se numera `a * 6 + b` y BFS los recorre con arreglos:

```c run
#include <stdio.h>
#include "queue.h"

#define A 3
#define B 5
#define META 4

int main(void) {
    int n = (A + 1) * (B + 1);   /* estados (a, b), numerados a * (B + 1) + b */
    int dist[(A + 1) * (B + 1)], padre[(A + 1) * (B + 1)], ids[(A + 1) * (B + 1)];
    for (int e = 0; e < n; e++) {
        dist[e] = -1;
        padre[e] = -1;
        ids[e] = e;
    }

    Queue *cola = queue_create();
    dist[0] = 0;
    queue_insert(cola, &ids[0]);
    int final = -1;
    while (queue_size(cola) > 0 && final == -1) {
        int e = *(int *) queue_remove(cola);
        int a = e / (B + 1);
        int b = e % (B + 1);
        if (a == META || b == META) {
            final = e;
            break;
        }
        int deAaB = a < B - b ? a : B - b;
        int deBaA = b < A - a ? b : A - a;
        int sigA[6] = {A, a, 0, a, a - deAaB, a + deBaA};
        int sigB[6] = {b, B, b, 0, b + deAaB, b - deBaA};
        for (int k = 0; k < 6; k++) {
            int otro = sigA[k] * (B + 1) + sigB[k];
            if (dist[otro] == -1) {
                dist[otro] = dist[e] + 1;
                padre[otro] = e;
                queue_insert(cola, &ids[otro]);
            }
        }
    }
    queue_destroy(cola);

    int camino[(A + 1) * (B + 1)];
    int largo = 0;
    for (int e = final; e != -1; e = padre[e]) {
        camino[largo] = e;
        largo++;
    }
    printf("Pasos: %d\n", dist[final]);
    for (int i = largo - 1; i >= 0; i--) {
        printf("(%d, %d)%s", camino[i] / (B + 1), camino[i] % (B + 1), i > 0 ? " -> " : "\n");
    }
    return 0;
}
```

```output
Pasos: 6
(0, 0) -> (0, 5) -> (3, 2) -> (0, 2) -> (2, 0) -> (2, 5) -> (3, 4)
```

Nadie escribió las aristas: cada estado calcula sus 6 vecinos cuando sale de la cola. Algunos vecinos son el mismo estado, como vaciar una jarra que ya estaba vacía, pero no importa, porque ya están marcados.

```pip
idea: Un estado guarda todo lo que influye en lo que puedes hacer después. Con una sola jarra no alcanza, porque pasar agua depende de las dos.
```

## Estados que no caben en un arreglo

En el laberinto y en las jarras, cada estado se convierte fácilmente en un número pequeño. No siempre es así. En un rompecabezas de 8 piezas deslizantes sobre un tablero de 3 por 3, un estado es el tablero completo, y hay 9! = 362 880 formas de ordenarlo.

Una solución cómoda es escribir el estado como un string, por ejemplo `"123456780"`, con el 0 en el hueco, y guardar los estados visitados en un mapa con `map.h`:

```c
Map *visitados = map_create(hash_string, equal_string);

/* ... al descubrir un estado nuevo: */
if (map_search(visitados, estado) == NULL) {
    map_insert(visitados, estado, datosDelEstado);
    queue_insert(cola, datosDelEstado);
}
```

Cada vecino se arma copiando el string y moviendo una pieza al hueco. Las operaciones del mapa cuestan O(1) en promedio, así que BFS sigue costando lo mismo que antes por cada estado que visita.

```quiz
question: ¿Qué cambia entre recorrer un grafo guardado en listas y uno implícito?
options:
  - Solo la forma de obtener los vecinos. El recorrido, la cola y las marcas funcionan igual.
  - Los grafos implícitos solo se pueden recorrer con DFS.
  - En un grafo implícito no hace falta marcar los visitados.
  - Los grafos implícitos siempre son árboles.
answer: 0
explain: En vez de recorrer una lista, los vecinos se calculan aplicando cada acción al estado actual. Las marcas siguen siendo necesarias, porque las acciones pueden volver a estados ya vistos, como vaciar y volver a llenar una jarra.
```
