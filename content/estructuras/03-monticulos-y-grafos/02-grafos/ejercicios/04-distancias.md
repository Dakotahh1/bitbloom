---
title: Distancias
difficulty: facil
minutes: 15
tags:
  - grafos
  - BFS
  - queue.h
summary: Calcula con BFS la distancia desde un nodo a todos los demás.
hints:
  - Haz el BFS de la lección desde s. dist[v] parte en -1 y sirve también para saber si v ya se descubrió.
  - text: La cola guarda punteros, así que usa un arreglo ids con ids[v] = v y encola &ids[v].
    after: 2
  - text: Para el más lejano, parte con s y cámbialo solo cuando encuentres una distancia estrictamente mayor. Así gana el de menor número.
    after: 3
tests:
  - in: |-
      8 8 0
      0 1
      0 2
      1 3
      2 3
      3 4
      4 5
      2 6
      6 5
    out: |
      Distancias desde 0: 0 1 1 2 3 3 2 -
      Alcanzables: 7 de 8
      Mas lejos: 4 (distancia 3)
  - in: 1 0 0
    out: |
      Distancias desde 0: 0
      Alcanzables: 1 de 1
      Mas lejos: 0 (distancia 0)
  - in: |-
      15 16 3
      6 14
      11 3
      13 7
      5 3
      6 1
      8 9
      10 13
      12 6
      11 5
      4 3
      11 0
      1 11
      14 12
      5 14
      0 3
      2 5
    hidden: true
    out: |
      Distancias desde 3: 1 2 2 0 1 1 3 - - - - 1 3 - 2
      Alcanzables: 10 de 15
      Mas lejos: 6 (distancia 3)
  - in: |-
      30 35 7
      17 8
      16 18
      17 3
      12 24
      24 0
      24 4
      3 24
      13 24
      7 14
      8 21
      27 0
      0 12
      27 21
      9 21
      0 1
      17 9
      12 1
      16 20
      18 5
      19 3
      24 5
      19 13
      26 6
      12 8
      18 24
      11 22
      14 21
      0 15
      12 9
      9 23
      0 23
      16 19
      24 19
      26 2
      17 10
    hidden: true
    out: |
      Distancias desde 7: 4 5 - 5 6 6 - 0 3 3 5 - 4 6 1 5 7 4 6 6 8 2 - 4 5 - - 3 - -
      Alcanzables: 22 de 30
      Mas lejos: 20 (distancia 8)
---

La entrada trae `n`, `m` y un nodo de partida `s`, y después las `m` aristas de un grafo no dirigido. Muestra la distancia desde `s` a cada nodo, contada en aristas, con `-` para los nodos a los que no se llega. Después muestra cuántos nodos se alcanzan, contando a `s`, y el más lejano. Si hay empate, el de menor número.

Con la entrada:

```
8 8 0
0 1
0 2
1 3
2 3
3 4
4 5
2 6
6 5
```

La salida es:

```output
Distancias desde 0: 0 1 1 2 3 3 2 -
Alcanzables: 7 de 8
Mas lejos: 4 (distancia 3)
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"
#include "queue.h"

typedef struct {
    int destino;
    int peso;
} Arista;

/* Agrega la arista u -> v. En un grafo no dirigido se agrega en los dos sentidos. */
void agregarArista(List **ady, int u, int v, int peso) {
    Arista *a = malloc(sizeof(Arista));
    a->destino = v;
    a->peso = peso;
    list_pushBack(ady[u], a);
}

/* Libera las aristas, las listas y el arreglo de listas. */
void liberarGrafo(List **ady, int n) {
    for (int u = 0; u < n; u++) {
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            free(a);
        }
        list_destroy(ady[u]);
    }
    free(ady);
}

/* Crea un grafo de n nodos sin aristas. */
List **crearGrafo(int n) {
    List **ady = malloc(n * sizeof(List *));
    for (int u = 0; u < n; u++) {
        ady[u] = list_create();
    }
    return ady;
}

int main(void) {
    int n, m, s;
    scanf("%d %d %d", &n, &m, &s);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        agregarArista(ady, u, v, 1);
        agregarArista(ady, v, u, 1);
    }

    liberarGrafo(ady, n);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"
#include "queue.h"

typedef struct {
    int destino;
    int peso;
} Arista;

/* Agrega la arista u -> v. En un grafo no dirigido se agrega en los dos sentidos. */
void agregarArista(List **ady, int u, int v, int peso) {
    Arista *a = malloc(sizeof(Arista));
    a->destino = v;
    a->peso = peso;
    list_pushBack(ady[u], a);
}

/* Libera las aristas, las listas y el arreglo de listas. */
void liberarGrafo(List **ady, int n) {
    for (int u = 0; u < n; u++) {
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            free(a);
        }
        list_destroy(ady[u]);
    }
    free(ady);
}

/* Crea un grafo de n nodos sin aristas. */
List **crearGrafo(int n) {
    List **ady = malloc(n * sizeof(List *));
    for (int u = 0; u < n; u++) {
        ady[u] = list_create();
    }
    return ady;
}

int main(void) {
    int n, m, s;
    scanf("%d %d %d", &n, &m, &s);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        agregarArista(ady, u, v, 1);
        agregarArista(ady, v, u, 1);
    }

    int *dist = malloc(n * sizeof(int));
    int *ids = malloc(n * sizeof(int));
    for (int v = 0; v < n; v++) {
        dist[v] = -1;
        ids[v] = v;
    }
    Queue *cola = queue_create();
    dist[s] = 0;
    queue_insert(cola, &ids[s]);
    while (queue_size(cola) > 0) {
        int u = *(int *) queue_remove(cola);
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            if (dist[a->destino] == -1) {
                dist[a->destino] = dist[u] + 1;
                queue_insert(cola, &ids[a->destino]);
            }
        }
    }
    queue_destroy(cola);

    int alcanzables = 0;
    int lejos = s;
    printf("Distancias desde %d:", s);
    for (int v = 0; v < n; v++) {
        if (dist[v] == -1) {
            printf(" -");
        } else {
            printf(" %d", dist[v]);
            alcanzables++;
            if (dist[v] > dist[lejos]) {
                lejos = v;
            }
        }
    }
    printf("\n");
    printf("Alcanzables: %d de %d\n", alcanzables, n);
    printf("Mas lejos: %d (distancia %d)\n", lejos, dist[lejos]);
    liberarGrafo(ady, n);
    free(dist);
    free(ids);
    return 0;
}
```

<!-- explicacion -->
BFS descubre los nodos por capas: primero los que están a distancia 1, después los que están a distancia 2, y así. Por eso, la primera vez que descubre un nodo lo hace con su distancia definitiva, y nunca hay que corregirla. Cada nodo entra a la cola una vez y cada lista se recorre una vez, en O(n + m).

<!-- pasos -->
1. Guarda cada arista en los dos sentidos.
2. Parte con todas las distancias en -1, salvo la del nodo de partida, que es 0.
3. Usa una cola: saca un nodo y mira a sus vecinos.
4. Un vecino sin distancia queda a una más que el nodo actual, y entra a la cola.
5. Al final muestra las distancias, cuántos nodos tienen una y cuál es el más lejano.

<!-- ojo -->
Los nodos a los que no se llega se muestran con un guion, y no compiten por ser el más lejano.

<!-- pregunta -->
```quiz
question: Las aristas son 0-1, 1-2, 2-3 y 0-3. ¿A qué distancia del 0 está el 3?
options:
  - "1"
  - "2"
  - "3"
answer: 0
explain: Hay una arista directa. El camino por el 1 y el 2 es más largo.
```
