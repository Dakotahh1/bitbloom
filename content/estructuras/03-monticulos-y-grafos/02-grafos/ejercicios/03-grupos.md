---
title: Grupos
difficulty: media
minutes: 20
tags:
  - grafos
  - DFS
  - componentes
summary: Encuentra las componentes conexas con DFS y responde si dos nodos están en el mismo grupo.
hints:
  - 'Numera los grupos como en la lección: grupo[v] parte en -1, y cada DFS que empieza en un nodo sin grupo marca con un número nuevo todo lo que alcanza.'
  - text: Para los tamaños, cuenta los nodos de cada grupo en un arreglo y ordénalo con qsort, de mayor a menor.
    after: 2
  - text: Con los grupos numerados, cada consulta compara grupo[u] con grupo[v], sin recorrer nada.
    after: 3
tests:
  - in: |-
      9 6
      0 1
      1 2
      3 4
      5 6
      6 7
      7 5
      3
      0 2
      3 5
      8 8
    out: |
      Grupos: 4
      Tamanos: 3 3 2 1
      0 y 2: mismo grupo
      3 y 5: distinto grupo
      8 y 8: mismo grupo
  - in: |-
      20 14
      4 8
      18 6
      17 7
      11 6
      10 9
      17 18
      13 1
      8 7
      5 8
      7 16
      7 1
      16 1
      8 16
      4 18
      5
      16 10
      2 16
      18 4
      0 19
      14 11
    out: |
      Grupos: 9
      Tamanos: 11 2 1 1 1 1 1 1 1
      16 y 10: distinto grupo
      2 y 16: distinto grupo
      18 y 4: mismo grupo
      0 y 19: distinto grupo
      14 y 11: distinto grupo
  - in: |-
      40 30
      16 23
      8 39
      26 9
      17 31
      22 23
      22 13
      22 1
      31 30
      26 8
      4 13
      35 4
      35 28
      39 1
      6 26
      23 17
      31 34
      39 34
      1 20
      18 10
      26 2
      27 21
      14 13
      28 12
      8 14
      18 28
      32 9
      39 25
      21 37
      28 21
      14 9
      5
      18 9
      37 10
      31 25
      37 38
      3 18
    hidden: true
    out: |
      Grupos: 13
      Tamanos: 28 1 1 1 1 1 1 1 1 1 1 1 1
      18 y 9: mismo grupo
      37 y 10: mismo grupo
      31 y 25: mismo grupo
      37 y 38: distinto grupo
      3 y 18: distinto grupo
---

La entrada trae un grafo no dirigido de `n` nodos, con `n` hasta 2000, y `m` aristas, y después `q` consultas `u v`. Muestra cuántos grupos tiene el grafo, es decir, cuántas componentes conexas, y sus tamaños de mayor a menor. Después, para cada consulta, muestra si `u` y `v` están en el mismo grupo.

Con la entrada:

```
9 6
0 1
1 2
3 4
5 6
6 7
7 5
3
0 2
3 5
8 8
```

La salida es:

```output
Grupos: 4
Tamanos: 3 3 2 1
0 y 2: mismo grupo
3 y 5: distinto grupo
8 y 8: mismo grupo
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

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

/* Marca con el número dado todos los nodos que alcanza desde u. */
void dfs(List **ady, int u, int *grupo, int numero) {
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

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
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

/* Marca con el número dado todos los nodos que alcanza desde u. */
void dfs(List **ady, int u, int *grupo, int numero) {
    grupo[u] = numero;
    for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
        if (grupo[a->destino] == -1) {
            dfs(ady, a->destino, grupo, numero);
        }
    }
}

int deMayorAMenor(const void *a, const void *b) {
    return *(const int *) b - *(const int *) a;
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

    int *grupo = malloc(n * sizeof(int));
    for (int v = 0; v < n; v++) {
        grupo[v] = -1;
    }
    int grupos = 0;
    for (int v = 0; v < n; v++) {
        if (grupo[v] == -1) {
            dfs(ady, v, grupo, grupos);
            grupos++;
        }
    }

    int *tamano = calloc(grupos, sizeof(int));
    for (int v = 0; v < n; v++) {
        tamano[grupo[v]]++;
    }
    qsort(tamano, grupos, sizeof(int), deMayorAMenor);
    printf("Grupos: %d\n", grupos);
    printf("Tamanos:");
    for (int g = 0; g < grupos; g++) {
        printf(" %d", tamano[g]);
    }
    printf("\n");

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        if (grupo[u] == grupo[v]) {
            printf("%d y %d: mismo grupo\n", u, v);
        } else {
            printf("%d y %d: distinto grupo\n", u, v);
        }
    }
    liberarGrafo(ady, n);
    free(grupo);
    free(tamano);
    return 0;
}
```

<!-- explicacion -->
Cada DFS que parte en un nodo sin grupo recorre exactamente su componente, así que numerar todos los grupos cuesta O(n + m). Después, cada consulta es una comparación en O(1). Hacer un recorrido por consulta también funcionaría, pero costaría O(n + m) cada vez.

Un nodo sin aristas forma un grupo de tamaño 1, y un nodo siempre está en el mismo grupo que sí mismo.

<!-- pasos -->
1. Guarda cada arista en los dos sentidos.
2. Parte con todos los nodos sin grupo.
3. Recorre los nodos. Cada uno que siga sin grupo empieza uno nuevo, y un recorrido en profundidad marca a todos los que alcanza.
4. Cuenta cuántos nodos tiene cada grupo y ordena esos tamaños de mayor a menor.
5. Dos nodos están juntos si tienen el mismo número de grupo.

<!-- ojo -->
Un nodo sin aristas también es un grupo, de tamaño 1.

<!-- pregunta -->
```quiz
question: Hay 6 nodos y las aristas 0-1, 2-3, 4-5 y 1-2. ¿Cuántos grupos hay?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: La arista 1-2 junta a los cuatro primeros. El 4 y el 5 quedan aparte.
```
