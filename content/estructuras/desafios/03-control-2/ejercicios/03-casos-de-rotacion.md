---
title: Casos de rotación
difficulty: media
minutes: 25
tags:
  - AVL
  - rotaciones
summary: Inserta claves en un AVL y cuenta cuántas veces se usó cada caso de rotación.
tests:
  - in: |-
      13
      30 10 50 5 20 15 40 45 60 70 3 1 80
    out: |
      Preorden: 20 10 3 1 5 15 50 40 30 45 70 60 80
      Altura: 3
      Casos: LL 1, LR 1, RR 2, RL 1
  - in: |-
      15
      1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
    out: |
      Preorden: 8 4 2 1 3 6 5 7 12 10 9 11 14 13 15
      Altura: 3
      Casos: LL 0, LR 0, RR 11, RL 0
  - in: |-
      1
      42
    hidden: true
    out: |
      Preorden: 42
      Altura: 0
      Casos: LL 0, LR 0, RR 0, RL 0
  - in: |-
      30
      319 131 380 184 408 354 483 431 379 334 473 272 15 239 398 128 333 27 462 81 58 191 241 445 127 195 279 53 294 7
    hidden: true
    out: |
      Preorden: 319 184 81 27 15 7 58 53 128 127 131 239 191 195 272 241 279 294 380 354 334 333 379 431 408 398 473 462 445 483
      Altura: 5
      Casos: LL 3, LR 2, RR 3, RL 1
  - in: |-
      22
      20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 5 25
    hidden: true
    out: |
      Preorden: 13 5 3 2 1 4 9 7 6 8 11 10 12 17 15 14 16 19 18 20 25
      Altura: 4
      Casos: LL 15, LR 0, RR 0, RL 0
---

Inserta `n` claves en un AVL, en el orden en que llegan, y cuenta cuántas veces se aplicó cada caso: LL y RR, con una rotación simple, y LR y RL, con una doble. Una rotación doble cuenta como un solo caso. Las claves repetidas se ignoran.

La plantilla lee las claves y muestra el resultado. Escribe todo lo del AVL: la altura guardada en cada nodo, las rotaciones, el balance y la inserción. Al final se muestran el preorden, la altura del árbol y la cantidad de cada caso, que se guarda en el arreglo `casos`.

Con la entrada:

```
13
30 10 50 5 20 15 40 45 60 70 3 1 80
```

La salida es:

```output
Preorden: 20 10 3 1 5 15 50 40 30 45 70 60 80
Altura: 3
Casos: LL 1, LR 1, RR 2, RL 1
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int clave;
    int altura;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

int casos[4];   /* LL, LR, RR, RL */

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->altura = 0;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

int altura(Nodo *n) {
    return -1;
}

Nodo *insertar(Nodo *raiz, int clave) {
    return raiz;
}

void preorden(Nodo *raiz) {
    if (raiz != NULL) {
        printf(" %d", raiz->clave);
        preorden(raiz->izq);
        preorden(raiz->der);
    }
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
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
    printf("\n");
    printf("Altura: %d\n", altura(raiz));
    printf("Casos: LL %d, LR %d, RR %d, RL %d\n", casos[0], casos[1], casos[2], casos[3]);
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
    int altura;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

int casos[4];   /* LL, LR, RR, RL */

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->altura = 0;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

int altura(Nodo *n) {
    if (n == NULL) {
        return -1;
    }
    return n->altura;
}

void actualizar(Nodo *n) {
    int izq = altura(n->izq);
    int der = altura(n->der);
    n->altura = 1 + (izq > der ? izq : der);
}

int balance(Nodo *n) {
    return altura(n->izq) - altura(n->der);
}

Nodo *rotarDerecha(Nodo *y) {
    Nodo *x = y->izq;
    y->izq = x->der;
    x->der = y;
    actualizar(y);
    actualizar(x);
    return x;
}

Nodo *rotarIzquierda(Nodo *x) {
    Nodo *y = x->der;
    x->der = y->izq;
    y->izq = x;
    actualizar(x);
    actualizar(y);
    return y;
}

Nodo *balancear(Nodo *n) {
    actualizar(n);
    if (balance(n) > 1) {
        if (balance(n->izq) < 0) {
            casos[1]++;
            n->izq = rotarIzquierda(n->izq);
        } else {
            casos[0]++;
        }
        return rotarDerecha(n);
    }
    if (balance(n) < -1) {
        if (balance(n->der) > 0) {
            casos[3]++;
            n->der = rotarDerecha(n->der);
        } else {
            casos[2]++;
        }
        return rotarIzquierda(n);
    }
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
    } else {
        return raiz;
    }
    return balancear(raiz);
}

void preorden(Nodo *raiz) {
    if (raiz != NULL) {
        printf(" %d", raiz->clave);
        preorden(raiz->izq);
        preorden(raiz->der);
    }
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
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
    printf("\n");
    printf("Altura: %d\n", altura(raiz));
    printf("Casos: LL %d, LR %d, RR %d, RL %d\n", casos[0], casos[1], casos[2], casos[3]);
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Es la inserción del AVL, con un contador en cada rama de `balancear`. La elección entre rotación simple y doble depende del hijo del lado alto: si se inclina hacia el mismo lado que el nodo, basta una rotación; si se inclina hacia el otro, primero hay que enderezarlo.

Con claves que llegan de menor a mayor, todas las rotaciones son RR. En la segunda prueba, 15 claves en orden necesitan 11 rotaciones y terminan en un árbol perfecto de altura 3.
