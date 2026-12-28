---
title: Los tres recorridos
difficulty: facil
minutes: 15
tags:
  - árboles
  - recursión
summary: Recorre un árbol binario de búsqueda en preorden, en orden y en postorden.
hints:
  - Las tres funciones tienen la misma forma. Si el nodo es NULL no hacen nada; si no, hacen tres cosas con el nodo y sus dos subárboles.
  - text: Lo único que cambia entre ellas es en qué momento se muestra la clave del nodo, antes, entre o después de las dos llamadas.
    after: 2
tests:
  - in: |-
      8
      41 20 65 11 29 50 91 32
    out: |
      Preorden: 41 20 11 29 32 65 50 91
      En orden: 11 20 29 32 41 50 65 91
      Postorden: 11 32 29 20 50 91 65 41
  - in: |-
      5
      1 2 3 4 5
    out: |
      Preorden: 1 2 3 4 5
      En orden: 1 2 3 4 5
      Postorden: 5 4 3 2 1
  - in: |-
      1
      7
    hidden: true
    out: |
      Preorden: 7
      En orden: 7
      Postorden: 7
  - in: |-
      10
      50 25 75 12 37 62 87 6 18 31
    hidden: true
    out: |
      Preorden: 50 25 12 6 18 37 31 75 62 87
      En orden: 6 12 18 25 31 37 50 62 75 87
      Postorden: 6 18 12 31 37 25 62 87 75 50
---

`main` lee `n` claves distintas y las inserta en un árbol binario de búsqueda. Completa las funciones que muestran sus tres recorridos en profundidad. Con la entrada:

```
8
41 20 65 11 29 50 91 32
```

El árbol queda así:

```text
          41
        /    \
      20      65
     /  \    /  \
   11   29  50   91
          \
           32
```

Y la salida es:

```output
Preorden: 41 20 11 29 32 65 50 91
En orden: 11 20 29 32 41 50 65 91
Postorden: 11 32 29 20 50 91 65 41
```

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

void preorden(Nodo *raiz) {
}

void enOrden(Nodo *raiz) {
}

void postorden(Nodo *raiz) {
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

    printf("Preorden:");
    preorden(raiz);
    printf("\nEn orden:");
    enOrden(raiz);
    printf("\nPostorden:");
    postorden(raiz);
    printf("\n");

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

void preorden(Nodo *raiz) {
    if (raiz != NULL) {
        printf(" %d", raiz->clave);
        preorden(raiz->izq);
        preorden(raiz->der);
    }
}

void enOrden(Nodo *raiz) {
    if (raiz != NULL) {
        enOrden(raiz->izq);
        printf(" %d", raiz->clave);
        enOrden(raiz->der);
    }
}

void postorden(Nodo *raiz) {
    if (raiz != NULL) {
        postorden(raiz->izq);
        postorden(raiz->der);
        printf(" %d", raiz->clave);
    }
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

    printf("Preorden:");
    preorden(raiz);
    printf("\nEn orden:");
    enOrden(raiz);
    printf("\nPostorden:");
    postorden(raiz);
    printf("\n");

    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Los tres recorridos visitan los mismos nodos con la misma recursión: solo cambia si la clave se muestra antes de los subárboles (preorden), entre ellos (en orden) o después (postorden).

En el segundo caso las claves llegan ordenadas y el árbol queda como una lista hacia la derecha. Por eso el preorden y el recorrido en orden coinciden, y el postorden sale al revés.

<!-- pasos -->
1. Las tres funciones parten igual: si el subárbol está vacío, no hacen nada.
2. Cada una hace tres cosas: muestra el nodo, recorre el lado izquierdo y recorre el derecho.
3. Lo único que cambia es cuándo se muestra el nodo: antes, entre los dos lados o después.

<!-- ojo -->
El lado izquierdo va siempre antes que el derecho, también en postorden.
