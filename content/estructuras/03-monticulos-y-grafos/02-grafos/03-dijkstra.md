---
title: Caminos más cortos con pesos
minutes: 18
---

Si las aristas tienen pesos, el camino más corto ya no es el de menos aristas. En este grafo, ir de 0 a 1 directo cuesta 4, pero pasando por 2 cuesta 1 + 2 = 3:

```text
   0 ---1--- 2 ---12-- 4
    \       / \       / \
     4     2   8     3   2
      \   /     \   /     \
       \ /       \ /       \
        1 ---5--- 3 ---6--- 5
```

Cada número sobre una arista es su peso, y las aristas no tienen dirección.

## El algoritmo de Dijkstra

El **algoritmo de Dijkstra** calcula la distancia más corta desde un nodo de partida hasta todos los demás, si ningún peso es negativo. La idea:

1. Todas las distancias empiezan en infinito, salvo la del nodo de partida, que es 0.
2. Se toma el nodo **no terminado** con la menor distancia conocida. Su distancia ya es definitiva: cualquier otro camino pasaría por un nodo con distancia mayor o igual, y los pesos no pueden achicarla.
3. Se revisan sus aristas. Si llegar a un vecino por este nodo es más barato que lo que se conocía, se actualiza su distancia. A esto se le llama **relajar** la arista.
4. Se repite hasta terminar todos los nodos alcanzables.

Para tomar siempre el nodo con menor distancia se usa una cola con prioridad. Con `heap.h`, la prioridad es la distancia con el signo cambiado. Cuando un nodo mejora su distancia, se agrega otra vez a la cola con la distancia nueva, y al sacarlo se ignoran las copias viejas de los nodos ya terminados:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "list.h"
#include "heap.h"

#define INFINITO 1000000000

typedef struct {
    int destino;
    int peso;
} Arista;

typedef struct {
    int nodo;
    int dist;
} Estado;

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

void empujar(Heap *cola, int nodo, int dist) {
    Estado *e = malloc(sizeof(Estado));
    e->nodo = nodo;
    e->dist = dist;
    heap_push(cola, e, -dist);
}

int main(void) {
    int n = 6;
    int m = 9;
    int aristas[][3] = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 5}, {2, 3, 8},
                        {3, 4, 3}, {2, 4, 12}, {4, 5, 2}, {3, 5, 6}};
    List *ady[6];
    for (int u = 0; u < n; u++) {
        ady[u] = list_create();
    }
    for (int i = 0; i < m; i++) {
        agregarArista(ady, aristas[i][0], aristas[i][1], aristas[i][2]);
        agregarArista(ady, aristas[i][1], aristas[i][0], aristas[i][2]);
    }

    int dist[6], padre[6], listo[6];
    for (int v = 0; v < n; v++) {
        dist[v] = INFINITO;
        padre[v] = -1;
        listo[v] = 0;
    }
    Heap *cola = heap_create();
    dist[0] = 0;
    empujar(cola, 0, 0);
    while (heap_size(cola) > 0) {
        Estado *e = heap_pop(cola);
        int u = e->nodo;
        free(e);
        if (listo[u]) {
            continue;
        }
        listo[u] = 1;
        printf("Listo %d con distancia %d\n", u, dist[u]);
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            int v = a->destino;
            int nueva = dist[u] + a->peso;
            if (nueva < dist[v]) {
                dist[v] = nueva;
                padre[v] = u;
                empujar(cola, v, nueva);
            }
        }
    }
    heap_destroy(cola);

    int camino[6];
    int largo = 0;
    for (int v = 5; v != -1; v = padre[v]) {
        camino[largo] = v;
        largo++;
    }
    printf("Camino a 5:");
    for (int i = largo - 1; i >= 0; i--) {
        printf(" %d", camino[i]);
    }
    printf(" (costo %d)\n", dist[5]);
    liberarGrafo(ady, n);
    return 0;
}
```

```output
Listo 0 con distancia 0
Listo 2 con distancia 1
Listo 1 con distancia 3
Listo 3 con distancia 8
Listo 4 con distancia 11
Listo 5 con distancia 13
Camino a 5: 0 2 1 3 4 5 (costo 13)
```

Los nodos terminan en orden de distancia. El 1 entra primero a la cola con distancia 4, desde 0, pero al terminar el 2 mejora a 3, y esa copia sale antes. La copia vieja, con 4, sale después y se ignora porque el 1 ya está listo.

```pip
idea: Dijkstra se parece al recorrido en anchura, pero con una cola con prioridad que entrega siempre el nodo más cercano.
question: Un nodo entra a la cola con distancia 9, y después otra vez con 6. ¿Qué copia sale primero?
options:
  - La de 9, porque entró antes
  - La de 6
  - Las dos a la vez
answer: 1
explain: Sale la de menor distancia. La otra se ignora, porque el nodo ya está listo.
```

Cada arista se relaja a lo más una vez por cada extremo, y cada relajación agrega un elemento a la cola, así que Dijkstra cuesta O((n + m) log n). Para guardar el camino se usa `padre`, igual que en BFS.

```quiz
question: En Dijkstra, ¿cuándo es definitiva la distancia de un nodo?
options:
  - Cuando se descubre por primera vez.
  - Cuando sale de la cola con prioridad sin estar terminado, porque ningún camino por nodos más lejanos puede mejorarla.
  - Cuando se relajan todas sus aristas.
  - Solo al final del algoritmo.
answer: 1
explain: El nodo que sale tiene la menor distancia entre los no terminados. Cualquier otro camino hasta él pasaría por uno de esos nodos, que ya están igual o más lejos, y los pesos no negativos no pueden acortarlo.
```

## Pesos negativos

Dijkstra supone que agregar aristas nunca acorta un camino. Con un peso negativo eso deja de ser cierto: un nodo terminado podría mejorar después, por un camino que pasa por la arista negativa, y el algoritmo ya no lo revisaría. Para esos grafos existen otros algoritmos, más lentos.

```pip
idea: Un nodo listo no se vuelve a revisar. Eso hace rápido a Dijkstra, y también es la razón de que falle con pesos negativos.
```

```quiz
question: Si todas las aristas pesan lo mismo, ¿qué algoritmo basta para los caminos más cortos?
options:
  - Dijkstra, porque es el único que sirve con pesos.
  - BFS, porque con pesos iguales el camino más barato es el de menos aristas.
  - DFS, porque recorre más rápido.
  - Ninguno, hace falta probar todos los caminos.
answer: 1
explain: Si cada arista pesa lo mismo, el costo de un camino es ese peso por la cantidad de aristas. BFS encuentra el de menos aristas en O(n + m), sin cola con prioridad.
```
