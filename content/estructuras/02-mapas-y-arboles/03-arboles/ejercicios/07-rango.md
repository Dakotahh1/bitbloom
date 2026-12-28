---
title: Claves en un rango
difficulty: media
minutes: 20
tags:
  - árboles
  - recursión
summary: Muestra las claves entre a y b visitando solo los subárboles que pueden tenerlas.
hints:
  - Si la clave del nodo es menor o igual que a, nada de su subárbol izquierdo puede estar en el rango. Si es mayor o igual que b, nada de su subárbol derecho.
  - text: Para mostrar en orden, sigue el esquema del recorrido en orden, pero baja a la izquierda solo si la clave es mayor que a y a la derecha solo si es menor que b.
    after: 2
  - text: Pasa los contadores de visitados y encontradas por referencia, con punteros, para que las llamadas recursivas los actualicen.
    after: 3
tests:
  - in: |-
      8
      41 20 65 11 29 50 91 32
      3
      25 45
      92 100
      0 1000
    out: |
      [25, 45]: 29 32 41 (visitados: 6)
      [92, 100]: ninguna (visitados: 3)
      [0, 1000]: 11 20 29 32 41 50 65 91 (visitados: 8)
  - in: |-
      5
      10 20 30 40 50
      2
      35 35
      40 40
    out: |
      [35, 35]: ninguna (visitados: 4)
      [40, 40]: 40 (visitados: 4)
  - in: |-
      10
      50 25 75 12 37 62 87 6 18 31
      3
      13 30
      60 90
      1 5
    hidden: true
    out: |
      [13, 30]: 18 25 (visitados: 6)
      [60, 90]: 62 75 87 (visitados: 4)
      [1, 5]: ninguna (visitados: 4)
---

`main` lee `n` claves distintas, las inserta en un árbol binario de búsqueda y después lee `q` consultas `a b`, con `a <= b`. Para cada consulta, muestra en orden las claves entre `a` y `b`, incluidos los dos, o `ninguna`, y cuántos nodos se visitaron.

Para no recorrer todo el árbol, la búsqueda baja a la izquierda de un nodo solo si su clave es mayor que `a`, y a la derecha solo si es menor que `b`. Cada nodo al que se llega cuenta como visitado.

Con la entrada:

```
8
41 20 65 11 29 50 91 32
3
25 45
92 100
0 1000
```

La salida es:

```output
[25, 45]: 29 32 41 (visitados: 6)
[92, 100]: ninguna (visitados: 3)
[0, 1000]: 11 20 29 32 41 50 65 91 (visitados: 8)
```

En la primera consulta, 11 y 91 no se visitan: 20 es menor que 25, así que su izquierda no puede tener claves del rango, y 65 es mayor que 45, así que tampoco su derecha.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int clave;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    }
    return raiz;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int n, q;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        printf("[%d, %d]:", a, b);
    }
    liberar(raiz);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int clave;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    }
    return raiz;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

void rango(Nodo *raiz, int a, int b, int *visitados, int *encontradas) {
    if (raiz == NULL) {
        return;
    }
    (*visitados)++;
    if (raiz->clave > a) {
        rango(raiz->izq, a, b, visitados, encontradas);
    }
    if (a <= raiz->clave && raiz->clave <= b) {
        printf(" %d", raiz->clave);
        (*encontradas)++;
    }
    if (raiz->clave < b) {
        rango(raiz->der, a, b, visitados, encontradas);
    }
}

int main(void) {
    int n, q;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        printf("[%d, %d]:", a, b);
        int visitados = 0, encontradas = 0;
        rango(raiz, a, b, &visitados, &encontradas);
        if (encontradas == 0) {
            printf(" ninguna");
        }
        printf(" (visitados: %d)\n", visitados);
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Es un recorrido en orden con dos condiciones que podan el árbol. Si la clave del nodo es menor o igual que `a`, todo su subárbol izquierdo es todavía más chico y no puede aportar nada; lo mismo con el subárbol derecho cuando la clave es mayor o igual que `b`.

Con esa poda, el costo es O(h + k), donde k es la cantidad de claves del rango: se baja por el borde del rango y se visitan solo los nodos que están dentro o pegados a él. Sin la poda, cada consulta recorrería los n nodos.

<!-- pasos -->
1. Si no hay nodo, vuelve. Si hay, cuenta uno visitado.
2. Baja a la izquierda solo si la clave es mayor que el comienzo del rango.
3. Si la clave está en el rango, muéstrala y cuenta una encontrada.
4. Baja a la derecha solo si la clave es menor que el final.
5. Al terminar, si no hubo ninguna, dilo. Muestra también cuántos visitaste.

<!-- ojo -->
Un nodo cuenta como visitado aunque su clave no esté en el rango.
