---
title: Alturas y balance de cada nodo
difficulty: facil
minutes: 15
tags:
  - árboles
  - AVL
summary: Calcula la altura y el factor de balance de cada nodo de un árbol binario de búsqueda.
hints:
  - 'altura sigue el molde de siempre: -1 para el árbol vacío y, para un nodo, 1 más la mayor altura de sus dos subárboles.'
  - text: El balance de un nodo es altura(raiz->izq) - altura(raiz->der). Muéstralo durante un recorrido en orden.
    after: 2
  - text: Para contar los desbalanceados, pasa un contador por referencia y súmale 1 cuando el balance sea menor que -1 o mayor que 1.
    after: 3
tests:
  - in: |-
      7
      41 20 65 11 29 32 30
    out: |
      11: altura 0, balance 0
      20: altura 3, balance -2
      29: altura 2, balance -2
      30: altura 0, balance 0
      32: altura 1, balance 1
      41: altura 4, balance 3
      65: altura 0, balance 0
      Desbalanceados: 3
  - in: |-
      3
      2 1 3
    out: |
      1: altura 0, balance 0
      2: altura 1, balance 0
      3: altura 0, balance 0
      Desbalanceados: 0
  - in: |-
      5
      1 2 3 4 5
    hidden: true
    out: |
      1: altura 4, balance -4
      2: altura 3, balance -3
      3: altura 2, balance -2
      4: altura 1, balance -1
      5: altura 0, balance 0
      Desbalanceados: 3
  - in: |-
      8
      41 20 65 11 29 50 91 32
    hidden: true
    out: |
      11: altura 0, balance 0
      20: altura 2, balance -1
      29: altura 1, balance -1
      32: altura 0, balance 0
      41: altura 3, balance 1
      50: altura 0, balance 0
      65: altura 1, balance 0
      91: altura 0, balance 0
      Desbalanceados: 0
---

`main` lee `n` claves distintas y las inserta en un árbol binario de búsqueda común, sin balancear. Completa dos funciones:

- `altura`, que devuelve la altura de un subárbol: -1 si está vacío.
- `revisar`, que recorre el árbol en orden y muestra, para cada nodo, su altura y su factor de balance, `altura(izquierdo) - altura(derecho)`. Además cuenta los nodos desbalanceados, los que tienen balance menor que -1 o mayor que 1.

Con la entrada:

```
7
41 20 65 11 29 32 30
```

La salida es:

```output
11: altura 0, balance 0
20: altura 3, balance -2
29: altura 2, balance -2
30: altura 0, balance 0
32: altura 1, balance 1
41: altura 4, balance 3
65: altura 0, balance 0
Desbalanceados: 3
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

int altura(Nodo *raiz) {
    return 0;
}

void revisar(Nodo *raiz, int *desbalanceados) {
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
    int desbalanceados = 0;
    revisar(raiz, &desbalanceados);
    printf("Desbalanceados: %d\n", desbalanceados);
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

void revisar(Nodo *raiz, int *desbalanceados) {
    if (raiz != NULL) {
        revisar(raiz->izq, desbalanceados);
        int balance = altura(raiz->izq) - altura(raiz->der);
        printf("%d: altura %d, balance %d\n", raiz->clave, altura(raiz), balance);
        if (balance < -1 || balance > 1) {
            (*desbalanceados)++;
        }
        revisar(raiz->der, desbalanceados);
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
    int desbalanceados = 0;
    revisar(raiz, &desbalanceados);
    printf("Desbalanceados: %d\n", desbalanceados);
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
El balance mide cuánto más alto es el lado izquierdo que el derecho, y para eso basta la altura de cada subárbol. En el ejemplo, 29 tiene a la derecha una cadena de dos nodos y a la izquierda nada: su balance es -1 - 1 = -2.

Esta solución llama a `altura` en cada nodo, y cada llamada recorre todo el subárbol, así que en el peor caso cuesta O(n²). Por eso un AVL guarda la altura en el nodo y la actualiza en O(1) cuando cambia algo.

<!-- pasos -->
1. La altura de un subárbol vacío es -1. La de un nodo es uno más que la de su lado más alto.
2. Para revisar, recorre en orden: el lado izquierdo, el nodo y el lado derecho.
3. En cada nodo, el balance es la altura de la izquierda menos la de la derecha.
4. Si el balance se sale de lo permitido, cuenta uno más.

<!-- ojo -->
El contador llega como puntero: hay que cambiar lo que hay en esa dirección.

<!-- pregunta -->
```quiz
question: Se insertan 10, 20 y 30, en ese orden. ¿Qué balance tiene el 10?
options:
  - "2"
  - "-1"
  - "-2"
answer: 2
explain: A la izquierda no hay nada, y eso es altura -1. A la derecha hay altura 1. La resta da -2.
```
