---
title: Alturas y factor de balance
minutes: 13
---

Un árbol binario de búsqueda cuesta O(h) por operación, y h puede ser n - 1 si las claves llegan ordenadas. Un **árbol balanceado** se reacomoda solo para que su altura se mantenga cerca de log₂ n, sin importar en qué orden llegan las claves.

El primero de estos árboles es el **AVL**, por las iniciales de sus autores, Adelson-Velski y Landis.

## La regla del AVL

En un AVL, para **cada** nodo, las alturas de sus dos subárboles difieren en a lo más 1. Esa diferencia es el **factor de balance**:

```text
balance(n) = altura(subárbol izquierdo) - altura(subárbol derecho)
```

En un AVL, el balance de todos los nodos es -1, 0 o 1. Un balance de 2 significa que el lado izquierdo es demasiado alto, y uno de -2, que lo es el derecho. Recuerda que la altura de un árbol vacío es -1.

Este programa muestra la altura y el balance de cada nodo de un ABB común:

```c run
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

int altura(Nodo *raiz) {
    if (raiz == NULL) {
        return -1;
    }
    int izq = altura(raiz->izq);
    int der = altura(raiz->der);
    return 1 + (izq > der ? izq : der);
}

void revisar(Nodo *raiz) {
    if (raiz != NULL) {
        revisar(raiz->izq);
        int balance = altura(raiz->izq) - altura(raiz->der);
        printf("%d: altura %d, balance %2d", raiz->clave, altura(raiz), balance);
        if (balance < -1 || balance > 1) {
            printf("  <- desbalanceado");
        }
        printf("\n");
        revisar(raiz->der);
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
    int claves[] = {50, 30, 70, 20, 40, 10};
    Nodo *raiz = NULL;
    for (int i = 0; i < 6; i++) {
        raiz = insertar(raiz, claves[i]);
    }
    revisar(raiz);
    liberar(raiz);
    return 0;
}
```

```output
10: altura 0, balance  0
20: altura 1, balance  1
30: altura 2, balance  1
40: altura 0, balance  0
50: altura 3, balance  2  <- desbalanceado
70: altura 0, balance  0
```

```text
          50          balance 2: a la izquierda hay altura 2 y a la derecha 0
        /    \
      30      70
     /  \
   20    40
   /
 10
```

Al insertar 10, el subárbol izquierdo de 50 creció y quedó dos niveles más alto que el derecho. Un AVL lo habría corregido en ese momento.

```pip
idea: "El signo del balance dice hacia dónde se inclina el árbol: positivo es a la izquierda y negativo, a la derecha."
```

```quiz
question: Un nodo tiene un subárbol izquierdo de altura 3 y uno derecho vacío. ¿Cuál es su factor de balance?
options:
  - "3"
  - "4"
  - "-4"
  - "2"
answer: 1
explain: El árbol vacío tiene altura -1, así que el balance es 3 - (-1) = 4. Está lejos de lo que permite un AVL.
```

## Guardar la altura en el nodo

Calcular la altura con recursión recorre todo el subárbol, y hacerlo en cada nodo es demasiado caro. Por eso un AVL guarda la altura de cada nodo en un campo y la actualiza a partir de sus hijos, en O(1):

```c
typedef struct Nodo {
    int clave;
    int altura;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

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
```

Un nodo nuevo nace con altura 0. Cada vez que cambia un subárbol, se llama a `actualizar` sobre los nodos del camino, de abajo hacia arriba.

```pip
idea: Al insertar solo cambian los nodos del camino. Los demás no se enteran, y por eso arreglar el árbol es barato.
question: Un AVL tiene un millón de claves y altura 20. Al insertar una, ¿cuántos nodos hay que revisar?
options:
  - Unos 20
  - La mitad
  - Todos
answer: 0
explain: Son los que hay entre la raíz y el nodo nuevo.
```

## Por qué la altura queda en O(log n)

¿Cuántos nodos tiene, como mínimo, un AVL de altura h? Para que tenga pocos nodos, un subárbol debe tener altura h - 1 y el otro h - 2, el mínimo que permite la regla. Entonces:

```text
N(0) = 1
N(1) = 2
N(h) = N(h - 1) + N(h - 2) + 1
```

| h    | 0 | 1 | 2 | 3 | 4  | 5  | 10  | 20    | 27     |
| ---- | - | - | - | - | -- | -- | --- | ----- | ------ |
| N(h) | 1 | 2 | 4 | 7 | 12 | 20 | 232 | 28656 | 832039 |

Es casi la sucesión de Fibonacci, que crece de forma exponencial. Dicho al revés: con n nodos, la altura de un AVL es a lo más alrededor de 1,44 log₂ n. Con un millón de claves, un AVL tiene a lo más altura 27, y un ABB sin balancear puede llegar a 999999.

```quiz
question: ¿Por qué un AVL guarda la altura en cada nodo en vez de calcularla cuando la necesita?
options:
  - Porque la regla del AVL lo exige.
  - Porque calcularla con recursión recorre todo el subárbol, y con el campo se actualiza en O(1) a partir de los hijos.
  - Porque así ocupa menos memoria.
  - Porque la altura de un nodo nunca cambia.
answer: 1
explain: Después de insertar o eliminar, hay que revisar el balance de cada nodo del camino. Si cada revisión recorriera el subárbol completo, la operación dejaría de ser O(log n).
```
