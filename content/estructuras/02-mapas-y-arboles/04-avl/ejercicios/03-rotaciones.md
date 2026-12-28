---
title: Rotar a mano
difficulty: media
minutes: 20
tags:
  - árboles
  - AVL
  - rotaciones
summary: Implementa las dos rotaciones de un AVL, dejando bien las alturas guardadas en los nodos.
hints:
  - 'rotarDerecha(y): x es y->izq. El hijo derecho de x pasa a ser el izquierdo de y, y y pasa a ser el derecho de x.'
  - text: Después de mover los punteros, actualiza primero el nodo que quedó abajo y después el que quedó arriba, porque la altura del de arriba depende de la del de abajo.
    after: 2
  - text: rotarIzquierda es el espejo de rotarDerecha. Las dos devuelven la nueva raíz del subárbol.
    after: 3
tests:
  - in: |-
      5
      30 20 40 10 25
      MOSTRAR
      DERECHA 30
      MOSTRAR
      IZQUIERDA 20
      MOSTRAR
      DERECHA 10
      IZQUIERDA 30
      MOSTRAR
    out: |
      Preorden: 30(2) 20(1) 10(0) 25(0) 40(0)
      Preorden: 20(2) 10(0) 30(1) 25(0) 40(0)
      Preorden: 30(2) 20(1) 10(0) 25(0) 40(0)
      No se puede rotar en 10
      Preorden: 40(3) 30(2) 20(1) 10(0) 25(0)
  - in: |-
      4
      50 40 30 20
      MOSTRAR
      DERECHA 40
      MOSTRAR
      DERECHA 99
    out: |
      Preorden: 50(3) 40(2) 30(1) 20(0)
      Preorden: 50(2) 30(1) 20(0) 40(0)
      No se puede rotar en 99
  - in: |-
      7
      40 20 60 10 30 50 70
      IZQUIERDA 20
      MOSTRAR
      DERECHA 60
      MOSTRAR
      IZQUIERDA 40
      MOSTRAR
    hidden: true
    out: |
      Preorden: 40(3) 30(2) 20(1) 10(0) 60(1) 50(0) 70(0)
      Preorden: 40(3) 30(2) 20(1) 10(0) 50(2) 60(1) 70(0)
      Preorden: 50(4) 40(3) 30(2) 20(1) 10(0) 60(1) 70(0)
---

Cada nodo de este árbol guarda su altura. `main` inserta `n` claves en un árbol binario de búsqueda común y después lee comandos:

- `DERECHA x` e `IZQUIERDA x` rotan en el nodo con clave `x`. Si no se puede, porque `x` no está o no tiene el hijo necesario, muestran `No se puede rotar en x`.
- `MOSTRAR` muestra el preorden, con la altura de cada nodo entre paréntesis.

La plantilla ya encuentra el nodo y conecta el resultado en su lugar. Completa `rotarDerecha` y `rotarIzquierda`, que mueven los punteros, actualizan las alturas y devuelven la nueva raíz del subárbol.

Con la entrada:

```
5
30 20 40 10 25
MOSTRAR
DERECHA 30
MOSTRAR
IZQUIERDA 20
MOSTRAR
DERECHA 10
IZQUIERDA 30
MOSTRAR
```

La salida es:

```output
Preorden: 30(2) 20(1) 10(0) 25(0) 40(0)
Preorden: 20(2) 10(0) 30(1) 25(0) 40(0)
Preorden: 30(2) 20(1) 10(0) 25(0) 40(0)
No se puede rotar en 10
Preorden: 40(3) 30(2) 20(1) 10(0) 25(0)
```

Rotar a la derecha en 30 sube a 20, y 25 pasa de ser hijo de 20 a ser hijo de 30. Rotar a la izquierda en 20 deshace ese cambio.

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

Nodo *rotarDerecha(Nodo *y) {
    return y;
}

Nodo *rotarIzquierda(Nodo *x) {
    return x;
}

/* Inserción de un ABB común que mantiene las alturas. */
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

/* Rota en el nodo con clave x. Devuelve la raíz del árbol y deja *hecho en 1 si pudo. */
Nodo *rotarEn(Nodo *raiz, int x, int aLaDerecha, int *hecho) {
    if (raiz == NULL) {
        return NULL;
    }
    if (x < raiz->clave) {
        raiz->izq = rotarEn(raiz->izq, x, aLaDerecha, hecho);
    } else if (x > raiz->clave) {
        raiz->der = rotarEn(raiz->der, x, aLaDerecha, hecho);
    } else if (aLaDerecha && raiz->izq != NULL) {
        *hecho = 1;
        return rotarDerecha(raiz);
    } else if (!aLaDerecha && raiz->der != NULL) {
        *hecho = 1;
        return rotarIzquierda(raiz);
    } else {
        return raiz;
    }
    actualizar(raiz);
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
            preorden(raiz);
            printf("\n");
        } else {
            scanf("%d", &x);
            int hecho = 0;
            raiz = rotarEn(raiz, x, strcmp(comando, "DERECHA") == 0, &hecho);
            if (!hecho) {
                printf("No se puede rotar en %d\n", x);
            }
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

/* Inserción de un ABB común que mantiene las alturas. */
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

/* Rota en el nodo con clave x. Devuelve la raíz del árbol y deja *hecho en 1 si pudo. */
Nodo *rotarEn(Nodo *raiz, int x, int aLaDerecha, int *hecho) {
    if (raiz == NULL) {
        return NULL;
    }
    if (x < raiz->clave) {
        raiz->izq = rotarEn(raiz->izq, x, aLaDerecha, hecho);
    } else if (x > raiz->clave) {
        raiz->der = rotarEn(raiz->der, x, aLaDerecha, hecho);
    } else if (aLaDerecha && raiz->izq != NULL) {
        *hecho = 1;
        return rotarDerecha(raiz);
    } else if (!aLaDerecha && raiz->der != NULL) {
        *hecho = 1;
        return rotarIzquierda(raiz);
    } else {
        return raiz;
    }
    actualizar(raiz);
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
            preorden(raiz);
            printf("\n");
        } else {
            scanf("%d", &x);
            int hecho = 0;
            raiz = rotarEn(raiz, x, strcmp(comando, "DERECHA") == 0, &hecho);
            if (!hecho) {
                printf("No se puede rotar en %d\n", x);
            }
        }
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Cada rotación cambia exactamente tres punteros: el del subárbol que se traspasa, el que une a los dos nodos y el que devuelve la función para que quien llama lo conecte. Las alturas se actualizan de abajo hacia arriba: el nodo que bajó primero y después el que subió, que depende de él.

Las alturas de los ancestros también pueden cambiar, como en el segundo caso, donde 50 baja de altura 3 a 2. Eso lo resuelve `rotarEn`, que actualiza cada nodo del camino a la vuelta de la recursión.

<!-- pasos -->
1. Guarda el hijo que va a subir.
2. El subárbol que está entre los dos cambia de padre: queda colgando del nodo que baja.
3. El nodo que baja pasa a ser hijo del que sube.
4. Actualiza la altura de los dos y devuelve el que subió.
5. La otra rotación es igual, con los lados cambiados.

<!-- ojo -->
Actualiza primero la altura del que quedó abajo: la del otro depende de ella.
