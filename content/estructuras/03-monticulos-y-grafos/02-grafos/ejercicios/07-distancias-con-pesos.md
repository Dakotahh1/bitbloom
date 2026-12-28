---
title: Distancias con pesos
difficulty: media
minutes: 30
tags:
  - grafos
  - Dijkstra
  - heap.h
summary: Implementa Dijkstra y calcula las distancias desde un nodo en un grafo generado de 100 000 nodos.
hints:
  - Sigue el Dijkstra de la lección. Cada elemento de la cola es un Estado con el nodo y su distancia, empujado con prioridad -distancia.
  - text: Al sacar un Estado, libéralo, y si su nodo ya está listo, ignóralo. Si no, márcalo listo y relaja sus aristas.
    after: 2
  - text: Relajar la arista de u a v es revisar si dist[u] + peso es menor que dist[v]. Si lo es, actualiza dist[v] y empuja v con la distancia nueva.
    after: 3
tests:
  - in: 8 10 4
    out: |
      Arista 1-0 con peso 31
      Arista 0-7 con peso 1
      Arista 7-3 con peso 34
      Arista 1-5 con peso 78
      Arista 3-3 con peso 82
      Arista 2-0 con peso 22
      Arista 6-5 con peso 14
      Arista 5-1 con peso 20
      Arista 6-5 con peso 52
      Arista 0-6 con peso 10
      Distancias: 0 31 22 35 - 24 10 1
      Alcanzables: 7 de 8
      Mas lejano: 3 (distancia 35)
      Suma de distancias: 123
  - in: 10 6 2
    out: |
      Arista 1-7 con peso 54
      Arista 8-9 con peso 25
      Arista 5-1 con peso 24
      Arista 6-8 con peso 2
      Arista 5-5 con peso 12
      Arista 1-9 con peso 53
      Distancias: 0 - - - - - - - - -
      Alcanzables: 1 de 10
      Mas lejano: 0 (distancia 0)
      Suma de distancias: 0
  - in: 100000 200000 7
    hidden: true
    out: |
      Alcanzables: 97945 de 100000
      Mas lejano: 95280 (distancia 585)
      Suma de distancias: 30042734
  - in: 60000 45000 11
    hidden: true
    out: |
      Alcanzables: 34741 de 60000
      Mas lejano: 5225 (distancia 2076)
      Suma de distancias: 33589805
---

La entrada trae `n`, `m` y una semilla, y la plantilla genera `m` aristas no dirigidas entre `n` nodos, con pesos de 1 a 100. Puede salir una arista de un nodo a sí mismo, o la misma arista dos veces, y no importa.

Completa `dijkstra`, que calcula la distancia más corta desde un nodo a todos los demás. La plantilla la usa desde el nodo 0 y muestra cuántos nodos se alcanzan, el más lejano y la suma de las distancias. Con hasta 10 nodos, muestra también las aristas y las distancias. Hay pruebas con 100 000 nodos y 200 000 aristas.

Con la entrada:

```
8 10 4
```

La salida es:

```output
Arista 1-0 con peso 31
Arista 0-7 con peso 1
Arista 7-3 con peso 34
Arista 1-5 con peso 78
Arista 3-3 con peso 82
Arista 2-0 con peso 22
Arista 6-5 con peso 14
Arista 5-1 con peso 20
Arista 6-5 con peso 52
Arista 0-6 con peso 10
Distancias: 0 31 22 35 - 24 10 1
Alcanzables: 7 de 8
Mas lejano: 3 (distancia 35)
Suma de distancias: 123
```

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

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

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

/* Deja en dist[v] la distancia de s a v, o INFINITO si no se llega. */
void dijkstra(List **ady, int n, int s, int *dist) {
}

int main(void) {
    int n, m;
    scanf("%d %d %u", &n, &m, &semilla);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u = siguiente() % n;
        int v = siguiente() % n;
        int peso = siguiente() % 100 + 1;
        agregarArista(ady, u, v, peso);
        agregarArista(ady, v, u, peso);
        if (n <= 10) {
            printf("Arista %d-%d con peso %d\n", u, v, peso);
        }
    }

    int *dist = malloc(n * sizeof(int));
    dijkstra(ady, n, 0, dist);

    int alcanzables = 0;
    int lejano = 0;
    long long suma = 0;
    for (int v = 0; v < n; v++) {
        if (dist[v] < INFINITO) {
            alcanzables++;
            suma += dist[v];
            if (dist[v] > dist[lejano]) {
                lejano = v;
            }
        }
    }
    if (n <= 10) {
        printf("Distancias:");
        for (int v = 0; v < n; v++) {
            if (dist[v] < INFINITO) {
                printf(" %d", dist[v]);
            } else {
                printf(" -");
            }
        }
        printf("\n");
    }
    printf("Alcanzables: %d de %d\n", alcanzables, n);
    printf("Mas lejano: %d (distancia %d)\n", lejano, dist[lejano]);
    printf("Suma de distancias: %lld\n", suma);
    liberarGrafo(ady, n);
    free(dist);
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

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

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

/* Deja en dist[v] la distancia de s a v, o INFINITO si no se llega. */
void dijkstra(List **ady, int n, int s, int *dist) {
    int *listo = calloc(n, sizeof(int));
    for (int v = 0; v < n; v++) {
        dist[v] = INFINITO;
    }
    Heap *cola = heap_create();
    dist[s] = 0;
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
            int nueva = dist[u] + a->peso;
            if (nueva < dist[a->destino]) {
                dist[a->destino] = nueva;
                empujar(cola, a->destino, nueva);
            }
        }
    }
    heap_destroy(cola);
    free(listo);
}

int main(void) {
    int n, m;
    scanf("%d %d %u", &n, &m, &semilla);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u = siguiente() % n;
        int v = siguiente() % n;
        int peso = siguiente() % 100 + 1;
        agregarArista(ady, u, v, peso);
        agregarArista(ady, v, u, peso);
        if (n <= 10) {
            printf("Arista %d-%d con peso %d\n", u, v, peso);
        }
    }

    int *dist = malloc(n * sizeof(int));
    dijkstra(ady, n, 0, dist);

    int alcanzables = 0;
    int lejano = 0;
    long long suma = 0;
    for (int v = 0; v < n; v++) {
        if (dist[v] < INFINITO) {
            alcanzables++;
            suma += dist[v];
            if (dist[v] > dist[lejano]) {
                lejano = v;
            }
        }
    }
    if (n <= 10) {
        printf("Distancias:");
        for (int v = 0; v < n; v++) {
            if (dist[v] < INFINITO) {
                printf(" %d", dist[v]);
            } else {
                printf(" -");
            }
        }
        printf("\n");
    }
    printf("Alcanzables: %d de %d\n", alcanzables, n);
    printf("Mas lejano: %d (distancia %d)\n", lejano, dist[lejano]);
    printf("Suma de distancias: %lld\n", suma);
    liberarGrafo(ady, n);
    free(dist);
    return 0;
}
```

<!-- explicacion -->
Cada arista se relaja a lo más una vez por cada extremo, y cada relajación que mejora una distancia empuja un Estado, así que la cola recibe O(m) elementos y el total cuesta O((n + m) log n). Con 200 000 aristas son unas pocas millones de operaciones.

Las copias viejas de un nodo que quedan en la cola se reconocen porque el nodo ya está listo, y se descartan sin revisar sus aristas otra vez. El nodo 4 del ejemplo no tiene aristas, así que queda con distancia INFINITO y no cuenta entre los alcanzables.

<!-- pasos -->
1. Parte con todas las distancias en infinito, salvo la del nodo de partida, y ponlo en la cola con prioridad.
2. Saca el más cercano. Si ya estaba listo, sáltalo.
3. Márcalo como listo y mira cada una de sus aristas.
4. Si llegar a un vecino por ahí cuesta menos que lo que se conocía, actualiza su distancia y ponlo en la cola.
5. Repite hasta que la cola quede vacía.

<!-- ojo -->
La cola entrega la prioridad mayor, y aquí hace falta la distancia menor.

<!-- pregunta -->
```quiz
question: Las aristas son 0-1 con peso 10, 0-2 con peso 3 y 2-1 con peso 4. ¿Cuál es la distancia del 0 al 1?
options:
  - "10"
  - "7"
  - "17"
answer: 1
explain: Pasando por el 2 cuesta 3 + 4, menos que ir directo.
```
