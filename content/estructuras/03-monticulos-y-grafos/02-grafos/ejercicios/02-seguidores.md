---
title: Seguidores
difficulty: facil
minutes: 20
tags:
  - grafos
  - grafo dirigido
  - list.h
summary: Guarda un grafo dirigido en listas de adyacencia y cuenta seguidores y pares mutuos.
hints:
  - En un grafo dirigido, la arista u v va solo en la lista de u. Los seguidores de v se cuentan con un arreglo que sube en cada arista que llega a v.
  - text: sigue(ady, u, v) recorre la lista de u buscando v.
    after: 2
  - text: Un par es mutuo si u sigue a v y v sigue a u. Para contar cada par una vez, revisa solo las aristas con u < v.
    after: 3
tests:
  - in: |-
      5 7
      0 1
      1 2
      2 1
      3 1
      0 3
      3 0
      4 2
    out: |
      0 sigue a: 1 3 (seguidores: 1)
      1 sigue a: 2 (seguidores: 3)
      2 sigue a: 1 (seguidores: 2)
      3 sigue a: 1 0 (seguidores: 1)
      4 sigue a: 2 (seguidores: 0)
      Mas seguido: 1
      Pares que se siguen mutuamente: 2
  - in: 3 0
    out: |
      0 sigue a: nadie (seguidores: 0)
      1 sigue a: nadie (seguidores: 0)
      2 sigue a: nadie (seguidores: 0)
      Mas seguido: 0
      Pares que se siguen mutuamente: 0
  - in: |-
      10 25
      8 0
      4 6
      7 1
      4 7
      7 0
      5 3
      2 3
      6 2
      0 9
      4 2
      0 4
      1 5
      4 0
      7 8
      0 3
      1 8
      8 1
      3 0
      4 3
      7 3
      1 9
      1 7
      3 5
      6 5
      1 4
    hidden: true
    out: |
      0 sigue a: 9 4 3 (seguidores: 4)
      1 sigue a: 5 8 9 7 4 (seguidores: 2)
      2 sigue a: 3 (seguidores: 2)
      3 sigue a: 0 5 (seguidores: 5)
      4 sigue a: 6 7 2 0 3 (seguidores: 2)
      5 sigue a: 3 (seguidores: 3)
      6 sigue a: 2 5 (seguidores: 1)
      7 sigue a: 1 0 8 3 (seguidores: 2)
      8 sigue a: 0 1 (seguidores: 2)
      9 sigue a: nadie (seguidores: 2)
      Mas seguido: 3
      Pares que se siguen mutuamente: 5
---

En una red social, que `u` siga a `v` no significa que `v` siga a `u`, así que las cuentas forman un grafo **dirigido**. La entrada trae `n` y `m`, y después `m` aristas `u v`, que significan que `u` sigue a `v`. Guarda el grafo en listas de adyacencia, agregando cada arista al final, y muestra:

- Para cada cuenta, a quiénes sigue, en el orden de la entrada, o `nadie`, y cuántos seguidores tiene.
- La cuenta con más seguidores. Si hay empate, la de menor número.
- Cuántos pares de cuentas se siguen mutuamente.

Nadie se sigue a sí mismo y no hay aristas repetidas.

Con la entrada:

```
5 7
0 1
1 2
2 1
3 1
0 3
3 0
4 2
```

La salida es:

```output
0 sigue a: 1 3 (seguidores: 1)
1 sigue a: 2 (seguidores: 3)
2 sigue a: 1 (seguidores: 2)
3 sigue a: 1 0 (seguidores: 1)
4 sigue a: 2 (seguidores: 0)
Mas seguido: 1
Pares que se siguen mutuamente: 2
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

/* Retorna 1 si u sigue a v. */
int sigue(List **ady, int u, int v) {
    return 0;
}

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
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

/* Retorna 1 si u sigue a v. */
int sigue(List **ady, int u, int v) {
    for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
        if (a->destino == v) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    List **ady = crearGrafo(n);
    int *seguidores = calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        agregarArista(ady, u, v, 1);
        seguidores[v]++;
    }

    int masSeguido = 0;
    for (int u = 0; u < n; u++) {
        printf("%d sigue a:", u);
        if (list_size(ady[u]) == 0) {
            printf(" nadie");
        }
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            printf(" %d", a->destino);
        }
        printf(" (seguidores: %d)\n", seguidores[u]);
        if (seguidores[u] > seguidores[masSeguido]) {
            masSeguido = u;
        }
    }
    printf("Mas seguido: %d\n", masSeguido);

    int mutuos = 0;
    for (int u = 0; u < n; u++) {
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            if (u < a->destino && sigue(ady, a->destino, u)) {
                mutuos++;
            }
        }
    }
    printf("Pares que se siguen mutuamente: %d\n", mutuos);
    liberarGrafo(ady, n);
    free(seguidores);
    return 0;
}
```

<!-- explicacion -->
En un grafo dirigido, cada arista se guarda una sola vez, en la lista del nodo de donde sale. Los seguidores son las aristas que **llegan**, y como las listas solo guardan las que salen, se cuentan aparte mientras se lee la entrada.

Para los mutuos, cada arista `u -> v` busca la arista `v -> u` en la lista de `v`, en O(grado). Como nadie se sigue a sí mismo, la búsqueda nunca recorre la misma lista que el ciclo de afuera, y su posición actual no se pierde.

<!-- pasos -->
1. Crea las listas y un contador de seguidores para cada cuenta, todos en cero.
2. Cada arista se agrega en un solo sentido, y suma un seguidor a la cuenta de destino.
3. Muestra la lista de cada cuenta. Si está vacía, dilo.
4. Busca la cuenta con más seguidores, y cámbiala solo si otra la supera.
5. Para los pares, mira cada arista y revisa si también existe la de vuelta.

<!-- ojo -->
Un par mutuo se ve desde los dos lados. Cuéntalo una sola vez.

<!-- pregunta -->
```quiz
question: El 0 sigue al 1, el 1 al 0, el 1 al 2 y el 2 al 0. ¿Cuántos pares se siguen mutuamente?
options:
  - "0"
  - "1"
  - "2"
answer: 1
explain: Solo el 0 y el 1 se siguen en los dos sentidos.
```
