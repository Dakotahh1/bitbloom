---
title: Eliminar en un AVL
difficulty: media
minutes: 30
tags:
  - árboles
  - AVL
  - eliminar
summary: Elimina claves de un AVL y rebalancea a la vuelta, aunque haga falta rotar en varios nodos del camino.
hints:
  - Parte de la eliminación del ABB y cambia el final. En vez de devolver raiz, termina con return balancear(raiz).
  - text: Si el nodo tiene dos hijos, copia en él la clave del sucesor y elimina esa clave de raiz->der. Esa llamada también balancea su propio camino.
    after: 2
  - text: Si el nodo es una hoja o tiene un solo hijo, libéralo y devuelve ese hijo, o NULL, sin balancear. El nodo desaparece, y su padre se balancea a la vuelta.
    after: 3
tests:
  - in: |-
      12
      8 5 3 2 1 4 7 6 11 10 9 12
      MOSTRAR
      ELIMINAR 12
      MOSTRAR
      ELIMINAR 5
      ELIMINAR 99
      ELIMINAR 7
      MOSTRAR
    out: |
      Preorden: 8(4) 5(3) 3(2) 2(1) 1(0) 4(0) 7(1) 6(0) 11(2) 10(1) 9(0) 12(0)
      Elimino 12 -> caso LL en 11 -> caso LL en 8
      Preorden: 5(3) 3(2) 2(1) 1(0) 4(0) 8(2) 7(1) 6(0) 10(1) 9(0) 11(0)
      Elimino 5
      Elimino 99 (no esta)
      Elimino 7 -> caso RR en 8
      Preorden: 6(3) 3(2) 2(1) 1(0) 4(0) 10(2) 8(1) 9(0) 11(0)
  - in: |-
      7
      40 20 10 30 60 50 70
      ELIMINAR 40
      ELIMINAR 50
      ELIMINAR 60
      ELIMINAR 10
      ELIMINAR 70
      ELIMINAR 20
      ELIMINAR 30
      MOSTRAR
      ELIMINAR 40
    hidden: true
    out: |
      Elimino 40
      Elimino 50
      Elimino 60 -> caso LL en 70
      Elimino 10 -> caso RL en 20
      Elimino 70
      Elimino 20
      Elimino 30
      Preorden: vacio
      Elimino 40 (no esta)
  - in: |-
      20
      42 10 7 5 8 9 20 13 12 28 31 69 51 47 56 54 65 75 71 84
      ELIMINAR 69
      ELIMINAR 75
      ELIMINAR 13
      MOSTRAR
      ELIMINAR 9
      ELIMINAR 0
      ELIMINAR 100
      MOSTRAR
      ELIMINAR 20
      ELIMINAR 12
      ELIMINAR 31
      MOSTRAR
      ELIMINAR 84
      ELIMINAR 42
      ELIMINAR 5
      MOSTRAR
    hidden: true
    out: |
      Elimino 69
      Elimino 75 -> caso LR en 71
      Elimino 13
      Preorden: 42(4) 10(3) 7(2) 5(0) 8(1) 9(0) 20(2) 12(0) 28(1) 31(0) 56(2) 51(1) 47(0) 54(0) 71(1) 65(0) 84(0)
      Elimino 9
      Elimino 0 (no esta)
      Elimino 100 (no esta)
      Preorden: 42(4) 10(3) 7(1) 5(0) 8(0) 20(2) 12(0) 28(1) 31(0) 56(2) 51(1) 47(0) 54(0) 71(1) 65(0) 84(0)
      Elimino 20
      Elimino 12
      Elimino 31
      Preorden: 42(3) 10(2) 7(1) 5(0) 8(0) 28(0) 56(2) 51(1) 47(0) 54(0) 71(1) 65(0) 84(0)
      Elimino 84
      Elimino 42
      Elimino 5
      Preorden: 47(3) 10(2) 7(1) 8(0) 28(0) 56(2) 51(1) 54(0) 71(1) 65(0)
---

La entrada trae primero las `n` claves de un AVL en preorden. Insertarlas en ese orden en un ABB común reconstruye el mismo árbol, así que `main` las inserta sin balancear. Después vienen los comandos:

- `ELIMINAR x`: elimina `x` y deja el árbol balanceado. Si `x` no está, se muestra `(no esta)`.
- `MOSTRAR`: muestra el preorden con la altura de cada nodo, o `vacio` si el árbol quedó sin nodos.

Completa `eliminar`. Es la eliminación del ABB: una hoja o un nodo con un solo hijo se reemplaza por ese hijo, y un nodo con dos hijos toma la clave de su sucesor, el menor de su subárbol derecho, que después se elimina de ese subárbol. La diferencia es que, a la vuelta de la recursión, cada nodo del camino se balancea con `balancear`, que ya está escrita y muestra los casos.

Una eliminación trae dos novedades respecto de la inserción:

- Puede desbalancear varios nodos del camino, uno después de otro. Al rotar, un subárbol puede quedar un nivel más bajo, y eso desbalancea al nodo de arriba.
- El hijo del lado alto puede tener balance 0. En ese caso basta una rotación simple, y `balancear` ya lo trata como LL o RR.

Si el nodo eliminado tenía dos hijos, el caso se muestra con la clave que el nodo tiene al balancear, que ya es la de su sucesor.

Con la entrada:

```
12
8 5 3 2 1 4 7 6 11 10 9 12
MOSTRAR
ELIMINAR 12
MOSTRAR
ELIMINAR 5
ELIMINAR 99
ELIMINAR 7
MOSTRAR
```

El árbol inicial es este:

```text
              8
          /       \
        5           11
      /   \        /  \
     3     7     10    12
    / \   /     /
   2   4 6     9
  /
 1
```

La salida es:

```output
Preorden: 8(4) 5(3) 3(2) 2(1) 1(0) 4(0) 7(1) 6(0) 11(2) 10(1) 9(0) 12(0)
Elimino 12 -> caso LL en 11 -> caso LL en 8
Preorden: 5(3) 3(2) 2(1) 1(0) 4(0) 8(2) 7(1) 6(0) 10(1) 9(0) 11(0)
Elimino 5
Elimino 99 (no esta)
Elimino 7 -> caso RR en 8
Preorden: 6(3) 3(2) 2(1) 1(0) 4(0) 10(2) 8(1) 9(0) 11(0)
```

Al eliminar 12, el nodo 11 queda con balance 2 y se rota. Su subárbol baja de altura 2 a 1, y eso deja a 8 con balance 2: se rota otra vez. Al eliminar 7, el hijo derecho de 8, que es 10, tiene balance 0, y basta una rotación a la izquierda.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

/* Inserción de un ABB común: con las claves en preorden reconstruye el AVL. */
Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    }
    actualizar(raiz);
    return raiz;
}

/* Elimina clave del subárbol y devuelve su nueva raíz. Deja *borrado en 1 si la encontró. */
Nodo *eliminar(Nodo *raiz, int clave, int *borrado) {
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
    int n, x;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }

    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            printf("Preorden:");
            if (raiz == NULL) {
                printf(" vacio");
            }
            preorden(raiz);
            printf("\n");
        } else {
            scanf("%d", &x);
            printf("Elimino %d", x);
            int borrado = 0;
            raiz = eliminar(raiz, x, &borrado);
            if (!borrado) {
                printf(" (no esta)");
            }
            printf("\n");
        }
    }
    liberar(raiz);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

/* Inserción de un ABB común: con las claves en preorden reconstruye el AVL. */
Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    }
    actualizar(raiz);
    return raiz;
}

/* Elimina clave del subárbol y devuelve su nueva raíz. Deja *borrado en 1 si la encontró. */
Nodo *eliminar(Nodo *raiz, int clave, int *borrado) {
    if (raiz == NULL) {
        return NULL;
    }
    if (clave < raiz->clave) {
        raiz->izq = eliminar(raiz->izq, clave, borrado);
    } else if (clave > raiz->clave) {
        raiz->der = eliminar(raiz->der, clave, borrado);
    } else {
        *borrado = 1;
        if (raiz->izq == NULL || raiz->der == NULL) {
            Nodo *hijo = raiz->izq;
            if (hijo == NULL) {
                hijo = raiz->der;
            }
            free(raiz);
            return hijo;
        }
        Nodo *sucesor = raiz->der;
        while (sucesor->izq != NULL) {
            sucesor = sucesor->izq;
        }
        raiz->clave = sucesor->clave;
        raiz->der = eliminar(raiz->der, sucesor->clave, borrado);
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
    int n, x;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }

    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            printf("Preorden:");
            if (raiz == NULL) {
                printf(" vacio");
            }
            preorden(raiz);
            printf("\n");
        } else {
            scanf("%d", &x);
            printf("Elimino %d", x);
            int borrado = 0;
            raiz = eliminar(raiz, x, &borrado);
            if (!borrado) {
                printf(" (no esta)");
            }
            printf("\n");
        }
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
La eliminación es la misma del ABB, con un solo cambio al final: cada nodo que sigue en el árbol pasa por `balancear` a la vuelta de la recursión. Como cada llamada devuelve la raíz que quedó en su subárbol y el padre la conecta en `raiz->izq` o `raiz->der`, las rotaciones de abajo quedan enganchadas antes de revisar al nodo de arriba.

En la inserción, una rotación devuelve el subárbol a la altura que tenía antes, y el resto del camino queda bien. En la eliminación, el subárbol rotado puede quedar un nivel más bajo, y el desbalance sube. Por eso hay que balancear el camino completo, hasta la raíz. Aun así son O(log n) nodos con trabajo constante en cada uno, así que eliminar cuesta O(log n).

<!-- pasos -->
1. Baja hasta la clave, como en un árbol común.
2. Si al nodo le falta algún hijo, libéralo y devuelve el otro.
3. Si tiene los dos, copia la menor clave de su lado derecho y después elimínala de ese lado.
4. A la vuelta, cada nodo del camino se balancea.
5. Devuelve lo que entrega balancear, porque la raíz pudo cambiar.

<!-- ojo -->
La clave copiada se elimina desde el lado derecho del nodo, y no desde la raíz del árbol.

<!-- pregunta -->
```quiz
question: El preorden de un AVL es 20, 10, 5, 30. Se elimina el 30. ¿Qué clave queda en la raíz?
options:
  - "20"
  - "10"
  - "5"
answer: 1
explain: El 20 queda con balance 2, y al rotar a la derecha sube el 10.
```
