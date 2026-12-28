---
title: El camino de una búsqueda
difficulty: facil
minutes: 12
tags:
  - árboles
summary: Muestra los nodos que recorre la búsqueda de cada clave en un árbol binario de búsqueda.
hints:
  - Baja desde la raíz con un ciclo, mostrando la clave de cada nodo que visitas.
  - text: El ciclo termina al encontrar la clave o al llegar a NULL. Lo que pasó decide si muestras (esta) o (no esta).
    after: 2
tests:
  - in: |-
      8
      41 20 65 11 29 50 91 32
      4
      32 45 41 100
    out: |
      Camino a 32: 41 20 29 32 (esta)
      Camino a 45: 41 65 50 (no esta)
      Camino a 41: 41 (esta)
      Camino a 100: 41 65 91 (no esta)
  - in: |-
      4
      10 20 30 40
      2
      40 5
    out: |
      Camino a 40: 10 20 30 40 (esta)
      Camino a 5: 10 (no esta)
  - in: |-
      7
      50 30 70 20 40 60 80
      3
      65 20 85
    hidden: true
    out: |
      Camino a 65: 50 70 60 (no esta)
      Camino a 20: 50 30 20 (esta)
      Camino a 85: 50 70 80 (no esta)
---

`main` lee `n` claves distintas y las inserta en un árbol binario de búsqueda. Después lee `q` consultas. Para cada consulta, muestra las claves de los nodos que la búsqueda visita, desde la raíz, y si la clave está o no.

Con la entrada:

```
8
41 20 65 11 29 50 91 32
4
32 45 41 100
```

La salida es:

```output
Camino a 32: 41 20 29 32 (esta)
Camino a 45: 41 65 50 (no esta)
Camino a 41: 41 (esta)
Camino a 100: 41 65 91 (no esta)
```

Para 45: es mayor que 41 y se baja a la derecha; es menor que 65 y se baja a la izquierda; es menor que 50, y como 50 no tiene hijo izquierdo, la búsqueda termina sin encontrarla.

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

void camino(Nodo *raiz, int x) {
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
        int x;
        scanf("%d", &x);
        camino(raiz, x);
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

void camino(Nodo *raiz, int x) {
    printf("Camino a %d:", x);
    Nodo *actual = raiz;
    while (actual != NULL && actual->clave != x) {
        printf(" %d", actual->clave);
        if (x < actual->clave) {
            actual = actual->izq;
        } else {
            actual = actual->der;
        }
    }
    if (actual != NULL) {
        printf(" %d (esta)\n", actual->clave);
    } else {
        printf(" (no esta)\n");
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
        int x;
        scanf("%d", &x);
        camino(raiz, x);
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Es la búsqueda de la lección, con un `printf` por cada nodo visitado. El ciclo se detiene en dos situaciones, y después se revisa cuál ocurrió: si `actual` no es `NULL`, se detuvo sobre la clave.

El largo del camino es justo el costo de la búsqueda. En el segundo caso, donde las claves llegaron ordenadas, buscar 40 pasa por todos los nodos.

<!-- pasos -->
1. Parte en la raíz y muestra la clave de cada nodo por el que pasas.
2. Si es la que buscas, di que está y termina.
3. Si no, baja a la izquierda si lo que buscas es menor, y a la derecha si es mayor.
4. Si te quedas sin nodo, di que no está.

<!-- ojo -->
La clave encontrada también es parte del camino, y se muestra una sola vez.
