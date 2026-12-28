---
title: Camino más corto
difficulty: media
minutes: 25
tags:
  - grafos
  - BFS
  - caminos
summary: Arma el camino con menos aristas entre dos nodos siguiendo los padres que deja un BFS.
hints:
  - Por cada consulta, haz un BFS desde s que guarde en padre[v] el nodo desde donde se descubrió v.
  - text: El camino se arma siguiendo padre desde t hasta s, y sale al revés. Guárdalo en un arreglo y muéstralo desde el final.
    after: 2
  - text: Si t no se descubrió, no hay camino. Si s y t son el mismo nodo, el camino es solo s, con 0 pasos.
    after: 3
tests:
  - in: |-
      8 8
      0 1
      0 2
      1 3
      2 6
      3 4
      4 5
      6 5
      6 7
      4
      0 5
      7 1
      3 3
      0 7
    out: |
      0 -> 2 -> 6 -> 5 (pasos: 3)
      7 -> 6 -> 2 -> 0 -> 1 (pasos: 4)
      3 (pasos: 0)
      0 -> 2 -> 6 -> 7 (pasos: 3)
  - in: |-
      14 15
      8 9
      0 7
      11 2
      11 13
      10 4
      11 8
      9 12
      0 13
      11 0
      3 1
      3 9
      4 8
      9 5
      0 3
      4 11
      5
      2 9
      5 1
      5 1
      6 13
      8 11
    out: |
      2 -> 11 -> 8 -> 9 (pasos: 3)
      5 -> 9 -> 3 -> 1 (pasos: 3)
      5 -> 9 -> 3 -> 1 (pasos: 3)
      Sin camino de 6 a 13
      8 -> 11 (pasos: 1)
  - in: |-
      25 28
      8 5
      19 3
      1 23
      16 5
      0 5
      1 18
      4 11
      20 15
      6 9
      12 15
      5 1
      15 24
      15 19
      8 7
      24 7
      13 12
      18 9
      9 15
      13 24
      20 10
      7 20
      21 5
      24 17
      9 12
      4 15
      22 21
      21 24
      20 2
      5
      24 23
      23 11
      12 14
      10 12
      3 0
    hidden: true
    out: |
      24 -> 21 -> 5 -> 1 -> 23 (pasos: 4)
      23 -> 1 -> 18 -> 9 -> 15 -> 4 -> 11 (pasos: 6)
      Sin camino de 12 a 14
      10 -> 20 -> 15 -> 12 (pasos: 3)
      3 -> 19 -> 15 -> 24 -> 21 -> 5 -> 0 (pasos: 6)
---

La entrada trae un grafo no dirigido de `n` nodos y `m` aristas, y después `q` consultas `s t`. Para cada consulta, muestra el camino con menos aristas de `s` a `t` y cuántos pasos tiene, o `Sin camino de s a t`. En las pruebas, ese camino siempre es único.

Con la entrada:

```
8 8
0 1
0 2
1 3
2 6
3 4
4 5
6 5
6 7
4
0 5
7 1
3 3
0 7
```

La salida es:

```output
0 -> 2 -> 6 -> 5 (pasos: 3)
7 -> 6 -> 2 -> 0 -> 1 (pasos: 4)
3 (pasos: 0)
0 -> 2 -> 6 -> 7 (pasos: 3)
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

/* BFS desde s. Deja en padre[v] el nodo desde donde se descubrió v. */
void bfs(List **ady, int n, int s, int *padre, int *ids) {
}

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        agregarArista(ady, u, v, 1);
        agregarArista(ady, v, u, 1);
    }
    int *padre = malloc(n * sizeof(int));
    int *ids = malloc(n * sizeof(int));
    for (int v = 0; v < n; v++) {
        ids[v] = v;
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int s, t;
        scanf("%d %d", &s, &t);
    }
    liberarGrafo(ady, n);
    free(padre);
    free(ids);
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

/* BFS desde s. Deja en padre[v] el nodo desde donde se descubrió v. */
void bfs(List **ady, int n, int s, int *padre, int *ids) {
    int *visto = calloc(n, sizeof(int));
    for (int v = 0; v < n; v++) {
        padre[v] = -1;
    }
    Queue *cola = queue_create();
    visto[s] = 1;
    queue_insert(cola, &ids[s]);
    while (queue_size(cola) > 0) {
        int u = *(int *) queue_remove(cola);
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            if (!visto[a->destino]) {
                visto[a->destino] = 1;
                padre[a->destino] = u;
                queue_insert(cola, &ids[a->destino]);
            }
        }
    }
    queue_destroy(cola);
    free(visto);
}

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        agregarArista(ady, u, v, 1);
        agregarArista(ady, v, u, 1);
    }
    int *padre = malloc(n * sizeof(int));
    int *ids = malloc(n * sizeof(int));
    int *camino = malloc(n * sizeof(int));
    for (int v = 0; v < n; v++) {
        ids[v] = v;
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int s, t;
        scanf("%d %d", &s, &t);
        bfs(ady, n, s, padre, ids);
        if (t != s && padre[t] == -1) {
            printf("Sin camino de %d a %d\n", s, t);
            continue;
        }
        int largo = 0;
        for (int v = t; v != -1; v = padre[v]) {
            camino[largo] = v;
            largo++;
        }
        printf("%d", camino[largo - 1]);
        for (int j = largo - 2; j >= 0; j--) {
            printf(" -> %d", camino[j]);
        }
        printf(" (pasos: %d)\n", largo - 1);
    }
    liberarGrafo(ady, n);
    free(padre);
    free(ids);
    free(camino);
    return 0;
}
```

<!-- explicacion -->
Un BFS desde `s` deja un árbol de padres: cada nodo descubierto apunta al nodo desde donde se descubrió, que está una capa más cerca de `s`. Seguir los padres desde `t` recorre un camino más corto al revés, y un arreglo auxiliar lo da vuelta.

Cada consulta hace su propio BFS, en O(n + m). Si hubiera muchas consultas desde el mismo `s`, convendría hacer un solo BFS y reutilizar los padres.

<!-- pasos -->
1. En cada consulta, haz un recorrido en anchura desde el nodo de partida.
2. Cada vez que descubres un nodo, anota desde cuál llegaste.
3. Si el destino nunca se descubrió, no hay camino.
4. Si se descubrió, parte en él y sigue lo anotado hasta el comienzo, guardando cada nodo.
5. Muestra lo guardado en el orden correcto. Los pasos son uno menos que los nodos.

<!-- ojo -->
Si la partida y el destino son el mismo nodo, el camino tiene un solo nodo y 0 pasos.

<!-- pregunta -->
```quiz
question: Desde el 0, anotaste que al 4 se llegó desde el 2, al 2 desde el 1 y al 1 desde el 0. ¿Cuál es el camino?
options:
  - "4 -> 2 -> 1 -> 0"
  - "0 -> 1 -> 2 -> 4"
  - "0 -> 4"
answer: 1
explain: Lo anotado se sigue desde el destino, así que sale al revés y hay que darlo vuelta.
```
