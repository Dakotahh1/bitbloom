---
title: Caminos más baratos
difficulty: dificil
minutes: 35
tags:
  - grafos
  - Dijkstra
  - conteo
summary: Calcula con Dijkstra el costo más barato y cuántos caminos distintos lo alcanzan.
hints:
  - Usa Dijkstra con un arreglo caminos de long long, donde caminos[s] parte en 1 y el resto en 0.
  - text: Al relajar la arista de u a v, si dist[u] + peso es menor que dist[v], caminos[v] pasa a ser caminos[u]. Si es igual, se le suma caminos[u].
    after: 2
  - text: Solo se relajan aristas al sacar un nodo por primera vez. En ese momento su distancia y su cantidad de caminos ya son definitivas, porque todos sus caminos más baratos vienen de nodos que salieron antes.
    after: 3
tests:
  - in: |-
      7 8 0
      0 1 2
      0 2 2
      1 2 1
      1 3 3
      2 3 3
      3 4 1
      3 5 4
      4 5 3
      4
      5
      3
      2
      6
    out: |
      A 5: costo 9 (caminos: 4)
      A 3: costo 5 (caminos: 2)
      A 2: costo 2 (caminos: 1)
      A 6: sin camino
  - in: |-
      20 45 3
      7 2 1
      9 1 3
      14 13 3
      3 1 2
      2 15 1
      2 14 2
      14 17 2
      0 6 2
      13 17 2
      6 5 1
      0 11 3
      12 14 2
      4 14 3
      19 9 2
      2 11 2
      9 2 2
      8 6 1
      6 2 1
      16 15 1
      0 18 2
      11 14 2
      2 8 3
      12 17 3
      12 6 2
      5 8 1
      14 16 3
      1 16 3
      15 4 1
      3 14 2
      13 1 3
      18 12 2
      17 10 2
      1 17 1
      1 5 3
      4 8 1
      11 6 1
      17 18 3
      17 2 1
      5 16 2
      10 6 2
      4 12 3
      7 9 2
      13 0 1
      12 10 2
      7 1 1
      4
      0
      19
      7
      3
    out: |
      A 0: costo 6 (caminos: 3)
      A 19: costo 7 (caminos: 2)
      A 7: costo 3 (caminos: 1)
      A 3: costo 0 (caminos: 1)
  - in: |-
      36 60 0
      7 8 1
      32 33 1
      4 10 1
      18 24 1
      27 33 1
      28 29 1
      20 21 1
      12 13 1
      20 26 1
      22 28 1
      22 23 1
      0 1 1
      26 32 1
      2 8 1
      21 22 1
      26 27 1
      14 20 1
      7 13 1
      8 14 1
      11 17 1
      16 22 1
      5 11 1
      9 10 1
      15 21 1
      19 20 1
      25 26 1
      27 28 1
      21 27 1
      19 25 1
      24 25 1
      28 34 1
      2 3 1
      30 31 1
      29 35 1
      13 19 1
      3 4 1
      10 16 1
      9 15 1
      8 9 1
      34 35 1
      15 16 1
      23 29 1
      16 17 1
      3 9 1
      24 30 1
      18 19 1
      17 23 1
      6 7 1
      1 2 1
      14 15 1
      25 31 1
      13 14 1
      1 7 1
      0 6 1
      31 32 1
      4 5 1
      6 12 1
      10 11 1
      33 34 1
      12 18 1
      3
      35
      14
      5
    hidden: true
    out: |
      A 35: costo 10 (caminos: 252)
      A 14: costo 4 (caminos: 6)
      A 5: costo 5 (caminos: 1)
---

La entrada trae `n`, `m` y un nodo de partida `s`, las `m` aristas no dirigidas `u v peso`, con pesos de al menos 1, y después `q` nodos de destino. Para cada destino, muestra el costo del camino más barato desde `s` y **cuántos caminos distintos** tienen ese costo, o `sin camino`. La cantidad cabe en un `long long`.

Con la entrada:

```
7 8 0
0 1 2
0 2 2
1 2 1
1 3 3
2 3 3
3 4 1
3 5 4
4 5 3
4
5
3
2
6
```

La salida es:

```output
A 5: costo 9 (caminos: 4)
A 3: costo 5 (caminos: 2)
A 2: costo 2 (caminos: 1)
A 6: sin camino
```

Al nodo 3 se llega con costo 5 pasando por 1 o por 2, así que hay 2 caminos. Al nodo 5 se llega con costo 9 desde 3, directo o pasando por 4, y cada forma se combina con los 2 caminos hasta 3: son 4.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"
#include "heap.h"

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

#define INFINITO 1000000000

typedef struct {
    int nodo;
    int dist;
} Estado;

void empujar(Heap *cola, int nodo, int dist) {
    Estado *e = malloc(sizeof(Estado));
    e->nodo = nodo;
    e->dist = dist;
    heap_push(cola, e, -dist);
}

int main(void) {
    int n, m, s;
    scanf("%d %d %d", &n, &m, &s);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u, v, peso;
        scanf("%d %d %d", &u, &v, &peso);
        agregarArista(ady, u, v, peso);
        agregarArista(ady, v, u, peso);
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int t;
        scanf("%d", &t);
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
#include "heap.h"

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

#define INFINITO 1000000000

typedef struct {
    int nodo;
    int dist;
} Estado;

void empujar(Heap *cola, int nodo, int dist) {
    Estado *e = malloc(sizeof(Estado));
    e->nodo = nodo;
    e->dist = dist;
    heap_push(cola, e, -dist);
}

int main(void) {
    int n, m, s;
    scanf("%d %d %d", &n, &m, &s);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u, v, peso;
        scanf("%d %d %d", &u, &v, &peso);
        agregarArista(ady, u, v, peso);
        agregarArista(ady, v, u, peso);
    }

    int *dist = malloc(n * sizeof(int));
    long long *caminos = calloc(n, sizeof(long long));
    int *listo = calloc(n, sizeof(int));
    for (int v = 0; v < n; v++) {
        dist[v] = INFINITO;
    }
    Heap *cola = heap_create();
    dist[s] = 0;
    caminos[s] = 1;
    empujar(cola, s, 0);
    while (heap_size(cola) > 0) {
        Estado *e = heap_pop(cola);
        int u = e->nodo;
        free(e);
        if (listo[u]) {
            continue;
        }
        listo[u] = 1;
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            int v = a->destino;
            int nueva = dist[u] + a->peso;
            if (nueva < dist[v]) {
                dist[v] = nueva;
                caminos[v] = caminos[u];
                empujar(cola, v, nueva);
            } else if (nueva == dist[v]) {
                caminos[v] += caminos[u];
            }
        }
    }
    heap_destroy(cola);

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int t;
        scanf("%d", &t);
        if (dist[t] == INFINITO) {
            printf("A %d: sin camino\n", t);
        } else {
            printf("A %d: costo %d (caminos: %lld)\n", t, dist[t], caminos[t]);
        }
    }
    liberarGrafo(ady, n);
    free(dist);
    free(caminos);
    free(listo);
    return 0;
}
```

<!-- explicacion -->
Un camino más barato hasta `v` termina con una arista desde algún `u` tal que `dist[u] + peso = dist[v]`, y antes de esa arista es un camino más barato hasta `u`. Por eso la cantidad de caminos hasta `v` es la suma de las cantidades de todos esos `u`.

Como los pesos son al menos 1, cada uno de esos `u` está estrictamente más cerca que `v`, y sale de la cola antes. Cuando `v` sale, ya recibió todos los aportes. Con pesos 0 esto fallaría, porque dos nodos podrían estar a la misma distancia y depender uno del otro.

<!-- pasos -->
1. Usa Dijkstra, y lleva además cuántos caminos más baratos hay a cada nodo. El de partida tiene uno.
2. Si encuentras un camino más barato a un vecino, su cantidad pasa a ser la del nodo actual.
3. Si encuentras uno que cuesta lo mismo, suma la del nodo actual a la que ya tenía.
4. Responde cada destino con su distancia y su cantidad.

<!-- ojo -->
Cada nodo reparte su cantidad una sola vez, cuando queda listo. Las copias viejas de la cola se saltan.

<!-- pregunta -->
```quiz
question: Del 0 se llega al 1 y al 2, y de cada uno de ellos al 3. Todas las aristas pesan 1. ¿Cuántos caminos más baratos hay al 3?
options:
  - "1"
  - "2"
  - "4"
answer: 1
explain: Uno por el 1 y otro por el 2, los dos con costo 2.
```
