---
title: Nodos, hojas y altura
difficulty: facil
minutes: 15
tags:
  - árboles
  - recursión
summary: Mide un árbol con tres funciones recursivas que combinan lo que responden sus subárboles.
hints:
  - Cada función tiene como caso base el árbol vacío. Piensa qué vale cada medida para NULL.
  - text: 'Para un nodo: los nodos son 1 más los de cada lado; las hojas son 1 si no tiene hijos y, si tiene, la suma de las de cada lado; la altura es 1 más la mayor de sus dos subárboles.'
    after: 2
tests:
  - in: |-
      8
      41 20 65 11 29 50 91 32
    out: |
      Nodos: 8
      Hojas: 4
      Altura: 3
  - in: '0'
    out: |
      Nodos: 0
      Hojas: 0
      Altura: -1
  - in: |-
      5
      5 4 3 2 1
    out: |
      Nodos: 5
      Hojas: 1
      Altura: 4
  - in: |-
      1
      9
    hidden: true
    out: |
      Nodos: 1
      Hojas: 1
      Altura: 0
  - in: |-
      10
      50 25 75 12 37 62 87 6 18 31
    hidden: true
    out: |
      Nodos: 10
      Hojas: 5
      Altura: 3
---

Completa tres funciones que miden un árbol binario de búsqueda:

- `contarNodos`: cuántos nodos tiene.
- `contarHojas`: cuántos nodos no tienen hijos.
- `altura`: cuántos pasos tiene el camino más largo desde la raíz hasta una hoja. Un árbol de un solo nodo tiene altura 0, y uno vacío, -1.

`main` lee `n` claves distintas, las inserta y muestra las tres medidas. Con la entrada:

```
8
41 20 65 11 29 50 91 32
```

La salida es:

```output
Nodos: 8
Hojas: 4
Altura: 3
```

Las hojas son 11, 32, 50 y 91, y el camino más largo es 41, 20, 29, 32.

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

int contarNodos(Nodo *raiz) {
    return 0;
}

int contarHojas(Nodo *raiz) {
    return 0;
}

int altura(Nodo *raiz) {
    return 0;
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

    printf("Nodos: %d\n", contarNodos(raiz));
    printf("Hojas: %d\n", contarHojas(raiz));
    printf("Altura: %d\n", altura(raiz));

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

int contarNodos(Nodo *raiz) {
    if (raiz == NULL) {
        return 0;
    }
    return 1 + contarNodos(raiz->izq) + contarNodos(raiz->der);
}

int contarHojas(Nodo *raiz) {
    if (raiz == NULL) {
        return 0;
    }
    if (raiz->izq == NULL && raiz->der == NULL) {
        return 1;
    }
    return contarHojas(raiz->izq) + contarHojas(raiz->der);
}

int altura(Nodo *raiz) {
    if (raiz == NULL) {
        return -1;
    }
    int izq = altura(raiz->izq);
    int der = altura(raiz->der);
    if (izq > der) {
        return 1 + izq;
    }
    return 1 + der;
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

    printf("Nodos: %d\n", contarNodos(raiz));
    printf("Hojas: %d\n", contarHojas(raiz));
    printf("Altura: %d\n", altura(raiz));

    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Las tres funciones siguen el mismo molde: el árbol vacío es el caso base, y la respuesta de un nodo se arma con la de sus dos subárboles. Lo que cambia es cómo se combinan: sumando, o quedándose con el mayor.

Que la altura del árbol vacío sea -1 hace que una hoja tenga altura 0 sin un caso especial. Con las claves en orden decreciente, el árbol es una lista hacia la izquierda: tiene una sola hoja y altura `n - 1`.

<!-- pasos -->
1. Las tres funciones responden primero por el árbol vacío.
2. Los nodos son uno más que los de los dos lados juntos.
3. Una hoja cuenta uno. Los demás nodos no se cuentan: solo juntan las hojas de sus lados.
4. La altura es uno más que la del lado más alto.

<!-- ojo -->
Un árbol vacío tiene 0 nodos y 0 hojas, pero su altura es -1.

<!-- pregunta -->
```quiz
question: Se insertan 10, 20, 30 y 5, en ese orden. ¿Qué medidas tiene el árbol?
options:
  - "1 hoja y altura 3"
  - "2 hojas y altura 2"
  - "2 hojas y altura 3"
answer: 1
explain: "El 5 y el 30 no tienen hijos. El camino más largo es 10, 20, 30: son dos pasos."
```
