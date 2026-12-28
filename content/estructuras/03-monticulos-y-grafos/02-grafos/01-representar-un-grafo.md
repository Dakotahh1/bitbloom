---
title: Representar un grafo
minutes: 15
---

Un **grafo** es un conjunto de **nodos** unidos por **aristas**. Sirve para modelar cualquier cosa hecha de relaciones: ciudades y caminos, personas y amistades, páginas y enlaces, tareas y requisitos.

## Vocabulario

- En un grafo **no dirigido**, una arista une a dos nodos en los dos sentidos, como una amistad. En uno **dirigido**, va de un nodo a otro, como seguir a alguien en una red social.
- En un grafo **con pesos**, cada arista tiene un número, como la distancia de un camino o el precio de un pasaje.
- Los **vecinos** de un nodo son los que están unidos a él, y su **grado** es la cantidad de aristas que tiene.
- Un **camino** es una secuencia de nodos unidos por aristas. Si vuelve al nodo donde empezó, es un **ciclo**.
- Un grafo no dirigido es **conexo** si hay un camino entre cualquier par de nodos.

En este curso, los `n` nodos de un grafo se numeran de 0 a `n - 1`, y `m` es la cantidad de aristas.

```text
    0 --- 1 --- 3 --- 4
     \   /
      \ /
       2
```

Este grafo tiene 5 nodos y 5 aristas. El nodo 1 tiene grado 3, y 0, 1, 2 forman un ciclo.

```pip
idea: Antes de programar, decide qué es un nodo y qué es una arista. Con eso, medio problema está resuelto.
question: En el mapa de un metro, ¿qué son las aristas?
options:
  - Las estaciones
  - Los tramos entre dos estaciones
  - Los trenes
answer: 1
explain: Las estaciones son los nodos, y cada tramo une a dos de ellas.
```

## Matriz de adyacencia

La forma más directa es una matriz de `n` por `n`, donde `matriz[u][v]` vale 1 si hay una arista de `u` a `v`. En un grafo no dirigido es simétrica, y en uno con pesos guarda el peso en vez del 1.

Saber si dos nodos están unidos cuesta O(1), pero la matriz ocupa n² casillas aunque haya pocas aristas, y para recorrer los vecinos de un nodo hay que revisar su fila completa. Con 100 000 nodos serían 10 000 millones de casillas.

## Listas de adyacencia

La otra forma es guardar, para cada nodo, una lista con las aristas que salen de él. Con la biblioteca del curso, cada nodo tiene una `List *` con punteros a `Arista`:

```c run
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

void liberarGrafo(List **ady, int n) {
    for (int u = 0; u < n; u++) {
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            free(a);
        }
        list_destroy(ady[u]);
    }
}

int main(void) {
    int n = 5;
    int m = 5;
    int aristas[][2] = {{0, 1}, {0, 2}, {1, 2}, {1, 3}, {3, 4}};

    int matriz[5][5] = {0};
    List *ady[5];
    for (int u = 0; u < n; u++) {
        ady[u] = list_create();
    }
    for (int i = 0; i < m; i++) {
        int u = aristas[i][0];
        int v = aristas[i][1];
        matriz[u][v] = 1;
        matriz[v][u] = 1;
        agregarArista(ady, u, v, 1);
        agregarArista(ady, v, u, 1);
    }

    printf("Matriz:\n");
    for (int u = 0; u < n; u++) {
        for (int v = 0; v < n; v++) {
            printf(" %d", matriz[u][v]);
        }
        printf("\n");
    }
    printf("Listas:\n");
    for (int u = 0; u < n; u++) {
        printf("%d (grado %d):", u, list_size(ady[u]));
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            printf(" %d", a->destino);
        }
        printf("\n");
    }
    liberarGrafo(ady, n);
    return 0;
}
```

```output
Matriz:
 0 1 1 0 0
 1 0 1 1 0
 1 1 0 0 0
 0 1 0 0 1
 0 0 0 1 0
Listas:
0 (grado 2): 1 2
1 (grado 3): 0 2 3
2 (grado 2): 0 1
3 (grado 2): 1 4
4 (grado 1): 3
```

Cada arista no dirigida aparece en dos listas, una por cada extremo. Las listas ocupan O(n + m) y recorren los vecinos de un nodo en O(grado), que es lo que más hacen los algoritmos de grafos. Por eso son la representación habitual.

| Operación                  | Matriz | Listas    |
| -------------------------- | ------ | --------- |
| Memoria                    | O(n²)  | O(n + m)  |
| ¿Hay arista entre u y v?   | O(1)   | O(grado)  |
| Recorrer los vecinos de u  | O(n)   | O(grado)  |
| Recorrer todas las aristas | O(n²)  | O(n + m)  |

```pip
idea: En un grafo no dirigido, agrega cada arista en los dos sentidos. Olvidar el segundo es el error más común.
```

```quiz
question: Una red social tiene un millón de usuarios y cada uno sigue, en promedio, a 200 personas. ¿Qué representación conviene?
options:
  - La matriz, porque responde en O(1) si alguien sigue a otro.
  - Las listas, porque la matriz tendría un billón de casillas y casi todas valdrían 0.
  - Da lo mismo, las dos ocupan lo mismo.
  - Ninguna, un grafo así no se puede guardar.
answer: 1
explain: La matriz necesita n² = 10^12 casillas. Las listas guardan solo las 200 millones de aristas que existen, y recorrer los seguidos de alguien cuesta lo que tiene su lista.
```

```quiz
question: En un grafo no dirigido con m aristas guardado en listas de adyacencia, ¿cuántos elementos suman todas las listas?
options:
  - m
  - 2m
  - n + m
  - n²
answer: 1
explain: Cada arista se guarda en la lista de sus dos extremos. Por eso la suma de los grados de un grafo no dirigido es siempre el doble de la cantidad de aristas.
```
