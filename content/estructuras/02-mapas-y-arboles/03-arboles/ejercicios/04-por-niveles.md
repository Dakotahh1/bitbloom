---
title: Nivel por nivel
difficulty: media
minutes: 20
tags:
  - árboles
  - queue.h
summary: Muestra cada nivel del árbol en su propia línea, usando una cola.
hints:
  - Empieza con la raíz en la cola. Mientras la cola no esté vacía, procesa un nivel completo.
  - text: Al empezar un nivel, la cola tiene exactamente los nodos de ese nivel. Guarda queue_size(Q) en una variable y saca esa cantidad de nodos, encolando sus hijos.
    after: 2
tests:
  - in: |-
      8
      41 20 65 11 29 50 91 32
    out: |
      Nivel 0: 41
      Nivel 1: 20 65
      Nivel 2: 11 29 50 91
      Nivel 3: 32
  - in: |-
      3
      1 2 3
    out: |
      Nivel 0: 1
      Nivel 1: 2
      Nivel 2: 3
  - in: '0'
    out: |
      Arbol vacio
  - in: |-
      10
      50 25 75 12 37 62 87 6 18 31
    hidden: true
    out: |
      Nivel 0: 50
      Nivel 1: 25 75
      Nivel 2: 12 37 62 87
      Nivel 3: 6 18 31
  - in: |-
      6
      60 40 80 70 90 85
    hidden: true
    out: |
      Nivel 0: 60
      Nivel 1: 40 80
      Nivel 2: 70 90
      Nivel 3: 85
---

`main` lee `n` claves distintas y las inserta en un árbol binario de búsqueda. Completa `mostrarNiveles`, que muestra cada nivel en una línea, de izquierda a derecha. Si el árbol está vacío, muestra `Arbol vacio`.

Con la entrada:

```
8
41 20 65 11 29 50 91 32
```

La salida es:

```output
Nivel 0: 41
Nivel 1: 20 65
Nivel 2: 11 29 50 91
Nivel 3: 32
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"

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

void mostrarNiveles(Nodo *raiz) {
}

int main(void) {
    int n;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }
    mostrarNiveles(raiz);
    liberar(raiz);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"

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

void mostrarNiveles(Nodo *raiz) {
    if (raiz == NULL) {
        printf("Arbol vacio\n");
        return;
    }
    Queue *Q = queue_create();
    queue_insert(Q, raiz);
    int nivel = 0;
    while (queue_size(Q) > 0) {
        int cuantos = queue_size(Q);
        printf("Nivel %d:", nivel);
        for (int i = 0; i < cuantos; i++) {
            Nodo *n = queue_remove(Q);
            printf(" %d", n->clave);
            if (n->izq != NULL) {
                queue_insert(Q, n->izq);
            }
            if (n->der != NULL) {
                queue_insert(Q, n->der);
            }
        }
        printf("\n");
        nivel++;
    }
    queue_destroy(Q);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }
    mostrarNiveles(raiz);
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
En el recorrido por niveles, los nodos de un nivel salen de la cola antes que cualquiera del siguiente. El truco para separarlos en líneas es contar: al empezar un nivel, la cola tiene justo sus nodos, así que se guarda `queue_size(Q)` antes de sacar nada. Los hijos que se encolan durante esas vueltas quedan detrás y forman el nivel siguiente.

Guardar la cantidad en una variable es necesario, porque `queue_size(Q)` cambia en cada vuelta del `for`. La cola guarda punteros a los nodos del árbol, así que no se libera nada a través de ella.

<!-- pasos -->
1. Si el árbol está vacío, muestra el mensaje y termina.
2. Pon la raíz en una cola.
3. Cada vuelta es un nivel. Antes de empezarla, anota cuántos nodos hay en la cola.
4. Saca justo esa cantidad. Muestra cada uno y pon a sus hijos en la cola.
5. Termina la línea y pasa al nivel siguiente.

<!-- ojo -->
Mientras sacas los nodos de un nivel, la cola ya está recibiendo los del próximo.
