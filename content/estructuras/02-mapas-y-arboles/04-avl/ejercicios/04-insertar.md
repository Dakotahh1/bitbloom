---
title: Insertar en un AVL
difficulty: dificil
minutes: 35
tags:
  - árboles
  - AVL
  - rotaciones
summary: Escribe la inserción de un AVL con sus cuatro casos de rotación.
hints:
  - insertar es la del ABB, pero en vez de devolver raiz al final, devuelve balancear(raiz). Así se revisa cada nodo del camino, de abajo hacia arriba.
  - text: balancear actualiza la altura del nodo y mira su balance. Con 2, el lado izquierdo está alto; con -2, el derecho. El balance del hijo de ese lado decide si la rotación es simple o doble.
    after: 2
  - text: 'Con balance 2: si balance(n->izq) < 0 es LR, así que primero n->izq = rotarIzquierda(n->izq). En los dos casos se termina con return rotarDerecha(n).'
    after: 3
tests:
  - in: |-
      7
      50 40 30 45 47 60 55
    out: |
      Inserto 50
      Inserto 40
      Inserto 30 -> caso LL en 50
      Inserto 45
      Inserto 47 -> caso LR en 50
      Inserto 60 -> caso RR en 40
      Inserto 55 -> caso RL en 50
      Preorden: 47(2) 40(1) 30(0) 45(0) 55(1) 50(0) 60(0)
  - in: |-
      7
      1 2 3 4 5 6 7
    out: |
      Inserto 1
      Inserto 2
      Inserto 3 -> caso RR en 1
      Inserto 4
      Inserto 5 -> caso RR en 3
      Inserto 6 -> caso RR en 2
      Inserto 7 -> caso RR en 5
      Preorden: 4(2) 2(1) 1(0) 3(0) 6(1) 5(0) 7(0)
  - in: |-
      6
      60 50 40 30 20 10
    hidden: true
    out: |
      Inserto 60
      Inserto 50
      Inserto 40 -> caso LL en 60
      Inserto 30
      Inserto 20 -> caso LL en 40
      Inserto 10 -> caso LL en 50
      Preorden: 30(2) 20(1) 10(0) 50(1) 40(0) 60(0)
  - in: |-
      9
      20 4 26 3 9 15 8 2 1
    hidden: true
    out: |
      Inserto 20
      Inserto 4
      Inserto 26
      Inserto 3
      Inserto 9
      Inserto 15 -> caso LR en 20
      Inserto 8
      Inserto 2
      Inserto 1 -> caso LL en 3
      Preorden: 9(3) 4(2) 2(1) 1(0) 3(0) 8(0) 20(1) 15(0) 26(0)
---

Las rotaciones ya están en la plantilla. Completa:

- `balancear(n)`: actualiza la altura de `n` y, si quedó con balance 2 o -2, aplica el caso que corresponde y devuelve la nueva raíz del subárbol. Al rotar, muestra ` -> caso XX en k`, donde `XX` es `LL`, `LR`, `RR` o `RL` y `k` es la clave del nodo desbalanceado.
- `insertar(raiz, clave)`: la inserción del ABB, que a la vuelta balancea cada nodo del camino.

| Caso | Balance del nodo | Balance del hijo del lado alto | Rotaciones                                   |
| ---- | ---------------- | ------------------------------ | -------------------------------------------- |
| LL   | 2                | 0 o más                        | Derecha en el nodo.                          |
| LR   | 2                | Menos de 0                     | Izquierda en el hijo, derecha en el nodo.    |
| RR   | -2               | 0 o menos                      | Izquierda en el nodo.                        |
| RL   | -2               | Más de 0                       | Derecha en el hijo, izquierda en el nodo.    |

Con la entrada:

```
7
50 40 30 45 47 60 55
```

La salida es:

```output
Inserto 50
Inserto 40
Inserto 30 -> caso LL en 50
Inserto 45
Inserto 47 -> caso LR en 50
Inserto 60 -> caso RR en 40
Inserto 55 -> caso RL en 50
Preorden: 47(2) 40(1) 30(0) 45(0) 55(1) 50(0) 60(0)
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
    return n;
}

Nodo *insertar(Nodo *raiz, int clave) {
    return raiz;
}

void preorden(Nodo *raiz) {
    if (raiz != NULL) {
        printf(" %d(%d)", raiz->clave, raiz->altura);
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
        printf("Inserto %d", x);
        raiz = insertar(raiz, x);
        printf("\n");
    }
    printf("Preorden:");
    preorden(raiz);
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
    int altura;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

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
            printf(" -> caso LR en %d", n->clave);
            n->izq = rotarIzquierda(n->izq);
        } else {
            printf(" -> caso LL en %d", n->clave);
        }
        return rotarDerecha(n);
    }
    if (balance(n) < -1) {
        if (balance(n->der) > 0) {
            printf(" -> caso RL en %d", n->clave);
            n->der = rotarDerecha(n->der);
        } else {
            printf(" -> caso RR en %d", n->clave);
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
        printf(" %d(%d)", raiz->clave, raiz->altura);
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
        printf("Inserto %d", x);
        raiz = insertar(raiz, x);
        printf("\n");
    }
    printf("Preorden:");
    preorden(raiz);
    printf("\n");
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
La recursión hace el trabajo de recorrer el camino dos veces: al bajar busca dónde va la clave, y al volver cada llamada balancea su nodo y devuelve la raíz que quedó, que el padre conecta en `raiz->izq` o `raiz->der`. El primer nodo desbalanceado que se encuentra al volver es el más bajo, y al arreglarlo el subárbol recupera su altura anterior, así que ningún ancestro necesita otra rotación.

El hijo del lado alto decide entre rotación simple y doble: si está inclinado hacia afuera, como en LL o RR, basta una; si está inclinado hacia adentro, primero hay que enderezarlo. Cada inserción cuesta O(log n).

<!-- pasos -->
1. Inserta como en un árbol común. A la vuelta, cada nodo del camino pasa por balancear.
2. Balancear parte por actualizar la altura del nodo.
3. Si el balance es mayor que 1, mira a su hijo izquierdo. Si es menor que -1, mira al derecho.
4. Si ese hijo se inclina hacia el lado contrario, rótalo primero a él.
5. Después rota el nodo y devuelve la nueva raíz.

<!-- ojo -->
En una rotación doble se muestra un solo caso, con la clave del nodo desbalanceado y no la de su hijo.

<!-- pregunta -->
```quiz
question: Se insertan 10, 30 y 20, en ese orden. ¿Qué caso aparece?
options:
  - RR en 10
  - RL en 10
  - LR en 30
answer: 1
explain: El 10 queda con balance -2, y su hijo, el 30, se inclina a la izquierda por el 20.
```
