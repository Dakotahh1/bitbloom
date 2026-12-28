---
title: Anchura y profundidad
minutes: 18
---

Recorrer un grafo es visitar todos los nodos a los que se puede llegar desde uno de partida. A diferencia de un árbol, un grafo puede tener ciclos, así que cada recorrido marca los nodos que ya visitó para no entrar en un bucle infinito. Hay dos formas clásicas de hacerlo.

## Recorrido en anchura

El **recorrido en anchura** (BFS, por su nombre en inglés) visita primero los vecinos del nodo de partida, después los vecinos de esos vecinos, y así, por capas. Usa una cola: el nodo que se descubre primero es el primero que se explora.

Como avanza por capas, BFS encuentra la **distancia** de cada nodo al de partida, medida en cantidad de aristas, y si se guarda desde qué nodo se descubrió cada uno, también el camino más corto.

```text
  0 --- 1
  |     |
  2 --- 3 --- 4
  |           |
  6 --------- 5        7
```

```c run
#include <stdio.h>
#include <stdlib.h>
#include "list.h"
#include "queue.h"

typedef struct {
    int destino;
    int peso;
} Arista;

void agregarArista(List **ady, int u, int v, int peso) {
    Arista *a = malloc(sizeof(Arista));
    a->destino = v;
    a->peso = peso;
    list_pushBack(ady[u], a);
}

void liberarGrafo(List **ady, int n) {
    for (int u = 0; u < n; u++) {
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            free(a);
        }
        list_destroy(ady[u]);
    }
}

int main(void) {
    int n = 8;
    int m = 8;
    int aristas[][2] = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}, {4, 5}, {2, 6}, {6, 5}};
    List *ady[8];
    for (int u = 0; u < n; u++) {
        ady[u] = list_create();
    }
    for (int i = 0; i < m; i++) {
        agregarArista(ady, aristas[i][0], aristas[i][1], 1);
        agregarArista(ady, aristas[i][1], aristas[i][0], 1);
    }

    int dist[8], padre[8], ids[8];
    for (int v = 0; v < n; v++) {
        dist[v] = -1;
        padre[v] = -1;
        ids[v] = v;
    }
    Queue *cola = queue_create();
    dist[0] = 0;
    queue_insert(cola, &ids[0]);
    while (queue_size(cola) > 0) {
        int u = *(int *) queue_remove(cola);
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            int v = a->destino;
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                padre[v] = u;
                queue_insert(cola, &ids[v]);
            }
        }
    }
    queue_destroy(cola);

    for (int v = 0; v < n; v++) {
        if (dist[v] == -1) {
            printf("%d: no se llega\n", v);
        } else {
            printf("%d: distancia %d\n", v, dist[v]);
        }
    }

    int camino[8];
    int largo = 0;
    for (int v = 5; v != -1; v = padre[v]) {
        camino[largo] = v;
        largo++;
    }
    printf("Camino a 5:");
    for (int i = largo - 1; i >= 0; i--) {
        printf(" %d", camino[i]);
    }
    printf("\n");
    liberarGrafo(ady, n);
    return 0;
}
```

```output
0: distancia 0
1: distancia 1
2: distancia 1
3: distancia 2
4: distancia 3
5: distancia 3
6: distancia 2
7: no se llega
Camino a 5: 0 2 6 5
```

Algunos detalles del programa:

- `dist[v]` vale -1 mientras `v` no se descubre, así que sirve también para marcar los visitados.
- La cola guarda punteros, y `ids[v]` es una casilla que contiene el número `v` y vive todo el programa. Así no hace falta pedir memoria para cada nodo que entra.
- `padre[v]` es el nodo desde donde se descubrió `v`. El camino se arma siguiendo los padres desde el destino, y sale al revés, así que se guarda en un arreglo y se muestra desde el final.

Cada nodo entra a la cola una vez y cada lista se recorre una vez, así que BFS cuesta O(n + m).

```pip
idea: Marca cada nodo cuando lo pones en la cola, y no cuando lo sacas. Si esperas, el mismo nodo puede entrar varias veces.
```

```quiz
question: ¿Por qué BFS encuentra el camino con menos aristas?
options:
  - Porque revisa los vecinos de menor a mayor.
  - Porque explora por capas, y un nodo se descubre por primera vez desde la capa más cercana posible.
  - Porque usa una pila.
  - Porque recorre todas las aristas dos veces.
answer: 1
explain: Todos los nodos a distancia 1 salen de la cola antes que cualquiera a distancia 2, y así con cada capa. Cuando un nodo se descubre, no existe un camino más corto hasta él que no se haya explorado antes.
```

## Recorrido en profundidad

El **recorrido en profundidad** (DFS) avanza lo más lejos que puede por un camino y, cuando no hay nodos nuevos, retrocede y prueba otra rama. Se escribe naturalmente con recursión, que usa la pila de llamadas, o con una pila explícita.

DFS no encuentra distancias, pero sirve para muchas cosas, como contar las **componentes conexas** de un grafo, que son los grupos de nodos unidos entre sí:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

typedef struct {
    int destino;
    int peso;
} Arista;

void agregarArista(List **ady, int u, int v, int peso) {
    Arista *a = malloc(sizeof(Arista));
    a->destino = v;
    a->peso = peso;
    list_pushBack(ady[u], a);
}

void liberarGrafo(List **ady, int n) {
    for (int u = 0; u < n; u++) {
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            free(a);
        }
        list_destroy(ady[u]);
    }
}

void dfs(List **ady, int u, int *componente, int numero) {
    componente[u] = numero;
    for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
        if (componente[a->destino] == -1) {
            dfs(ady, a->destino, componente, numero);
        }
    }
}

int main(void) {
    int n = 9;
    int m = 6;
    int aristas[][2] = {{0, 1}, {1, 2}, {3, 4}, {5, 6}, {6, 7}, {7, 5}};
    List *ady[9];
    for (int u = 0; u < n; u++) {
        ady[u] = list_create();
    }
    for (int i = 0; i < m; i++) {
        agregarArista(ady, aristas[i][0], aristas[i][1], 1);
        agregarArista(ady, aristas[i][1], aristas[i][0], 1);
    }

    int componente[9];
    for (int v = 0; v < n; v++) {
        componente[v] = -1;
    }
    int cantidad = 0;
    for (int v = 0; v < n; v++) {
        if (componente[v] == -1) {
            dfs(ady, v, componente, cantidad);
            cantidad++;
        }
    }
    printf("Componentes: %d\n", cantidad);
    for (int c = 0; c < cantidad; c++) {
        printf("Componente %d:", c);
        for (int v = 0; v < n; v++) {
            if (componente[v] == c) {
                printf(" %d", v);
            }
        }
        printf("\n");
    }
    liberarGrafo(ady, n);
    return 0;
}
```

```output
Componentes: 4
Componente 0: 0 1 2
Componente 1: 3 4
Componente 2: 5 6 7
Componente 3: 8
```

Cada vez que el ciclo de `main` encuentra un nodo sin componente, empieza una componente nueva, y el DFS marca todos los nodos que alcanza desde él. El nodo 8 no tiene aristas, así que forma una componente él solo. DFS también cuesta O(n + m).

```pip
idea: Los dos recorridos visitan los mismos nodos. Usa anchura si te importa la distancia, y profundidad si solo quieres saber hasta dónde se llega.
question: Estás en un laberinto y quieres la salida más cercana. ¿Qué recorrido sirve?
options:
  - Anchura
  - Profundidad
  - Cualquiera de los dos
answer: 0
explain: Avanza por capas, así que la primera salida que encuentra es la más cercana.
```

> [!NOTE]
> En DFS, el marcado se hace al **entrar** a un nodo, antes de revisar sus vecinos. Si se marcara después, un ciclo como 5, 6, 7 haría que la recursión volviera a entrar a un nodo que todavía no está marcado.

```quiz
question: ¿Qué estructura usa BFS y cuál usa DFS para decidir qué nodo explorar después?
options:
  - BFS una pila y DFS una cola.
  - BFS una cola y DFS una pila, o la recursión, que funciona como una pila.
  - Los dos usan una cola con prioridad.
  - Los dos usan una lista ordenada.
answer: 1
explain: La cola hace que se explore primero lo que se descubrió antes, por capas. La pila hace que se siga por lo último que se descubrió, en profundidad.
```
