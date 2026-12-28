---
title: Orden de ramos
difficulty: media
minutes: 25
tags:
  - grafos
  - heap.h
  - orden topológico
summary: Ordena ramos según sus requisitos, tomando siempre el disponible de menor número.
hints:
  - Cuenta en faltan[b] cuántos requisitos tiene cada ramo. Los que parten con faltan en 0 están disponibles desde el principio.
  - text: Guarda los disponibles en un heap.h con prioridad -número, así sale siempre el de menor número.
    after: 2
  - text: Al tomar un ramo, resta 1 a faltan de cada ramo de su lista. El que llega a 0 pasa a estar disponible. Los que nunca se toman quedan bloqueados.
    after: 3
tests:
  - in: |-
      6 6
      0 2
      1 2
      2 3
      1 4
      4 3
      5 4
    out: |
      Orden: 0 1 2 5 4 3
  - in: |-
      6 6
      0 1
      1 2
      2 3
      3 1
      3 4
      0 5
    out: |
      Orden: 0 5
      Bloqueados: 4
  - in: |-
      15 22
      6 0
      2 8
      2 9
      4 5
      2 0
      8 1
      9 8
      9 12
      4 9
      9 0
      13 14
      7 10
      5 8
      12 10
      8 14
      3 1
      6 8
      5 13
      3 13
      10 1
      11 3
      2 6
    hidden: true
    out: |
      Orden: 2 4 5 6 7 9 0 8 11 3 12 10 1 13 14
  - in: |-
      2 2
      0 1
      1 0
    hidden: true
    out: |
      Orden:
      Bloqueados: 2
---

Una carrera tiene `n` ramos, numerados de 0 a `n - 1`, y `m` requisitos. Cada requisito `a b` dice que el ramo `a` se debe aprobar antes de tomar el `b`. Una alumna toma los ramos de a uno, y cada vez elige, entre los que tienen todos sus requisitos aprobados, el de menor número.

Muestra el orden en que los toma. Si hay requisitos circulares, algunos ramos nunca quedan disponibles: en ese caso, muestra además cuántos quedan bloqueados, como en `Bloqueados: 3`.

Con la entrada:

```
6 6
0 2
1 2
2 3
1 4
4 3
5 4
```

La salida es:

```output
Orden: 0 1 2 5 4 3
```

Al principio están disponibles 0, 1 y 5. Después de tomar 0 y 1, el 2 queda disponible, y como es menor que 5, va antes.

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

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    List **ady = crearGrafo(n);
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        agregarArista(ady, a, b, 1);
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

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    List **ady = crearGrafo(n);
    int *faltan = calloc(n, sizeof(int));   /* requisitos sin tomar de cada ramo */
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        agregarArista(ady, a, b, 1);
        faltan[b]++;
    }

    int *ids = malloc(n * sizeof(int));
    Heap *disponibles = heap_create();   /* el de menor número arriba */
    for (int v = 0; v < n; v++) {
        ids[v] = v;
        if (faltan[v] == 0) {
            heap_push(disponibles, &ids[v], -v);
        }
    }
    int tomados = 0;
    printf("Orden:");
    while (heap_size(disponibles) > 0) {
        int u = *(int *) heap_pop(disponibles);
        printf(" %d", u);
        tomados++;
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            faltan[a->destino]--;
            if (faltan[a->destino] == 0) {
                heap_push(disponibles, &ids[a->destino], -a->destino);
            }
        }
    }
    printf("\n");
    if (tomados < n) {
        printf("Bloqueados: %d\n", n - tomados);
    }
    heap_destroy(disponibles);
    liberarGrafo(ady, n);
    free(faltan);
    free(ids);
    return 0;
}
```

<!-- explicacion -->
Un orden de los nodos en que cada arista va de un nodo anterior a uno posterior se llama **orden topológico**, y solo existe si el grafo no tiene ciclos. Los ramos de un ciclo se esperan entre sí, su contador nunca llega a 0, y por eso quedan bloqueados, junto con los que dependen de ellos.

Cada ramo entra y sale de la cola una vez, y cada requisito se revisa una vez, así que el total cuesta O((n + m) log n). Con una cola común también se obtiene un orden válido, pero no necesariamente el de menor número en cada paso.

<!-- pasos -->
1. Cuenta cuántos requisitos le faltan a cada ramo.
2. Los que no tienen ninguno están disponibles. Guárdalos en una cola con prioridad donde salga primero el menor.
3. Saca uno y muéstralo. A cada ramo que lo pedía le falta un requisito menos.
4. Si a alguno ya no le falta ninguno, queda disponible.
5. Si al final tomaste menos ramos de los que hay, el resto está bloqueado.

<!-- ojo -->
La arista va del requisito al ramo que lo necesita, en un solo sentido.
