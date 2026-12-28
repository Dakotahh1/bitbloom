---
title: Rotaciones
minutes: 17
---

Cuando una inserción deja un nodo con balance 2 o -2, el AVL lo corrige con **rotaciones**: cambios de unos pocos punteros que bajan un lado y suben el otro, sin romper el orden del árbol.

## Rotar a la derecha y a la izquierda

Una rotación a la derecha en `y` sube a su hijo izquierdo `x`, y `y` pasa a ser hijo derecho de `x`:

```text
          y                      x
         / \                    / \
        x   C      ->          A   y
       / \                        / \
      A   B                      B   C
```

`A`, `B` y `C` son subárboles completos. El orden en orden no cambia: antes y después es `A`, `x`, `B`, `y`, `C`. Lo único que se mueve es `B`, que estaba a la derecha de `x` y queda a la izquierda de `y`; como sus claves están entre `x` e `y`, sigue en su lugar correcto.

```c
Nodo *rotarDerecha(Nodo *y) {
    Nodo *x = y->izq;
    y->izq = x->der;
    x->der = y;
    actualizar(y);      /* y quedó abajo: se actualiza primero */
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
```

Cada rotación devuelve la nueva raíz del subárbol, para que quien la llama la conecte en su lugar. Cuesta O(1).

```pip
idea: Para saber si rotaste bien, mira el recorrido en orden. Si cambió, hay un puntero mal conectado.
```

```quiz
question: Al rotar a la derecha en y, ¿qué subárbol cambia de padre?
options:
  - El subárbol izquierdo de x.
  - El subárbol derecho de x, que pasa a ser el izquierdo de y.
  - El subárbol derecho de y.
  - Ninguno, solo cambian x e y.
answer: 1
explain: Ese subárbol tiene claves mayores que x y menores que y. Al subir x, queda como hijo izquierdo de y, que es justo donde corresponde.
```

## Los cuatro casos

Al insertar, el nodo desbalanceado está en el camino de la clave nueva. Según hacia dónde está inclinado él y hacia dónde su hijo del lado alto, hay cuatro casos:

| Caso   | Situación                                             | Arreglo                                                  |
| ------ | ----------------------------------------------------- | -------------------------------------------------------- |
| **LL** | Balance 2 y el hijo izquierdo no se inclina a la derecha. | Rotar a la derecha en el nodo.                       |
| **RR** | Balance -2 y el hijo derecho no se inclina a la izquierda. | Rotar a la izquierda en el nodo.                    |
| **LR** | Balance 2 y el hijo izquierdo se inclina a la derecha. | Rotar a la izquierda en el hijo y después a la derecha en el nodo. |
| **RL** | Balance -2 y el hijo derecho se inclina a la izquierda. | Rotar a la derecha en el hijo y después a la izquierda en el nodo. |

Los casos LR y RL necesitan **rotación doble**: una sola rotación dejaría el árbol igual de inclinado hacia el otro lado. La primera rotación los convierte en un caso LL o RR.

```text
caso LR en 30:

    30               30               20
   /                /                /  \
 10       ->      20       ->      10    30
   \             /
    20         10

rotar a la izquierda en 10   rotar a la derecha en 30
```

## Insertar en un AVL

La inserción es la del ABB, y a la vuelta de la recursión cada nodo del camino se balancea:

```c run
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

/* Si el nodo quedó desbalanceado, lo arregla y devuelve la nueva raíz del subárbol. */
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
    int claves[] = {10, 20, 30, 40, 50, 25};
    Nodo *raiz = NULL;
    for (int i = 0; i < 6; i++) {
        printf("Inserto %d", claves[i]);
        raiz = insertar(raiz, claves[i]);
        printf("\n");
    }
    printf("Preorden:");
    preorden(raiz);
    printf("\n");
    liberar(raiz);
    return 0;
}
```

```output
Inserto 10
Inserto 20
Inserto 30 -> caso RR en 10
Inserto 40
Inserto 50 -> caso RR en 30
Inserto 25 -> caso RL en 20
Preorden: 30(2) 20(1) 10(0) 25(0) 40(1) 50(0)
```

El preorden muestra cada clave con su altura entre paréntesis. Al insertar 25, la raíz 20 queda con balance -2 y su hijo derecho, 40, inclinado a la izquierda por el 30 y el 25: es un caso RL, y la rotación doble sube a 30 como raíz.

```pip
idea: "Mira dos signos: el del nodo y el de su hijo del lado alto. Si apuntan al mismo lado, basta una rotación. Si son contrarios, hacen falta dos."
question: Un nodo tiene balance 2 y su hijo izquierdo tiene balance 1. ¿Qué caso es?
options:
  - LL
  - LR
  - RR
answer: 0
explain: Los dos se inclinan a la izquierda.
```

Después de una inserción basta una rotación, simple o doble, para que todo el árbol vuelva a cumplir la regla, porque el subárbol arreglado recupera la altura que tenía antes de insertar. Insertar cuesta O(log n): se baja por el camino y se vuelve por él haciendo trabajo constante en cada nodo.

```quiz
question: Un nodo tiene balance -2 y su hijo derecho tiene balance 1. ¿Qué se hace?
options:
  - Una rotación a la izquierda en el nodo.
  - Una rotación a la derecha en el nodo.
  - Una rotación a la derecha en el hijo y después una a la izquierda en el nodo.
  - Nada, el árbol sigue siendo AVL.
answer: 2
explain: Es el caso RL. El hijo derecho se inclina a la izquierda, así que una sola rotación a la izquierda dejaría el desbalance al otro lado. Primero se endereza el hijo con una rotación a la derecha.
```

## La diferencia con un ABB común

Con claves que llegan ordenadas, la diferencia es enorme. Este programa inserta las claves de 1 a 1000, en orden, en un ABB común y en un AVL:

```c run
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
            n->izq = rotarIzquierda(n->izq);
        }
        return rotarDerecha(n);
    }
    if (balance(n) < -1) {
        if (balance(n->der) > 0) {
            n->der = rotarDerecha(n->der);
        }
        return rotarIzquierda(n);
    }
    return n;
}

/* Inserta en un AVL si balanceado es 1, o en un ABB común si es 0. */
Nodo *insertar(Nodo *raiz, int clave, int balanceado) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave, balanceado);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave, balanceado);
    } else {
        return raiz;
    }
    if (balanceado) {
        return balancear(raiz);
    }
    actualizar(raiz);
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
    Nodo *abb = NULL;
    Nodo *avl = NULL;
    for (int clave = 1; clave <= 1000; clave++) {
        abb = insertar(abb, clave, 0);
        avl = insertar(avl, clave, 1);
    }
    printf("ABB: altura %d\n", altura(abb));
    printf("AVL: altura %d\n", altura(avl));
    liberar(abb);
    liberar(avl);
    return 0;
}
```

```output
ABB: altura 999
AVL: altura 9
```

Con 1000 claves, cualquier árbol binario tiene altura 9 como mínimo, porque uno de altura 8 tiene a lo más 511 nodos. El AVL llegó justo a ese mínimo.
