---
title: Eliminar claves
difficulty: dificil
minutes: 30
tags:
  - árboles
  - recursión
summary: Implementa la eliminación en un árbol binario de búsqueda con sus tres casos.
hints:
  - Igual que insertar, eliminar devuelve la nueva raíz del subárbol. Si la clave es menor, se elimina en el subárbol izquierdo y se guarda lo que devuelve en raiz->izq, y lo mismo a la derecha.
  - text: Si el nodo tiene a lo más un hijo, ese hijo (o NULL) toma su lugar. Libera el nodo y devuelve el hijo.
    after: 2
  - text: Si tiene dos hijos, busca la menor clave de su subárbol derecho, cópiala en el nodo y elimina esa clave del subárbol derecho.
    after: 3
tests:
  - in: |-
      INSERTAR 50
      INSERTAR 30
      INSERTAR 70
      INSERTAR 20
      INSERTAR 40
      INSERTAR 60
      INSERTAR 80
      INSERTAR 65
      PREORDEN
      ELIMINAR 70
      PREORDEN
      ELIMINAR 50
      PREORDEN
      ELIMINAR 99
      ELIMINAR 30
      PREORDEN
    out: |
      Preorden: 50 30 20 40 70 60 65 80
      Preorden: 50 30 20 40 80 60 65
      Preorden: 60 30 20 40 80 65
      99 no esta
      Preorden: 60 40 20 80 65
  - in: |-
      INSERTAR 1
      ELIMINAR 1
      PREORDEN
      ELIMINAR 1
      INSERTAR 2
      PREORDEN
    out: |
      Preorden: vacio
      1 no esta
      Preorden: 2
  - in: |-
      INSERTAR 10
      INSERTAR 20
      INSERTAR 30
      INSERTAR 40
      ELIMINAR 10
      PREORDEN
      ELIMINAR 30
      PREORDEN
      INSERTAR 25
      INSERTAR 35
      ELIMINAR 20
      PREORDEN
    hidden: true
    out: |
      Preorden: 20 30 40
      Preorden: 20 40
      Preorden: 40 25 35
---

`main` lee comandos: `INSERTAR x`, `ELIMINAR x` y `PREORDEN`, que muestra el preorden del árbol o `vacio`. Completa `eliminar`, que saca la clave `x` del árbol y devuelve la nueva raíz. Si `x` no está, `main` muestra `x no esta`.

Cuando el nodo tiene dos hijos, su lugar lo toma su **sucesor**: la menor clave de su subárbol derecho.

Con la entrada:

```
INSERTAR 50
INSERTAR 30
INSERTAR 70
INSERTAR 20
INSERTAR 40
INSERTAR 60
INSERTAR 80
INSERTAR 65
PREORDEN
ELIMINAR 70
PREORDEN
ELIMINAR 50
PREORDEN
ELIMINAR 99
ELIMINAR 30
PREORDEN
```

La salida es:

```output
Preorden: 50 30 20 40 70 60 65 80
Preorden: 50 30 20 40 80 60 65
Preorden: 60 30 20 40 80 65
99 no esta
Preorden: 60 40 20 80 65
```

Al eliminar 70, su sucesor es 80. Al eliminar 50, su sucesor es 60, que tiene un hijo, 65, y ese hijo sube a su lugar.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

Nodo *buscar(Nodo *raiz, int clave) {
    while (raiz != NULL && raiz->clave != clave) {
        if (clave < raiz->clave) {
            raiz = raiz->izq;
        } else {
            raiz = raiz->der;
        }
    }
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

Nodo *eliminar(Nodo *raiz, int clave) {
    return raiz;
}

int main(void) {
    Nodo *raiz = NULL;
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d", &x);
            raiz = insertar(raiz, x);
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            scanf("%d", &x);
            if (buscar(raiz, x) == NULL) {
                printf("%d no esta\n", x);
            } else {
                raiz = eliminar(raiz, x);
            }
        } else if (strcmp(comando, "PREORDEN") == 0) {
            printf("Preorden:");
            if (raiz == NULL) {
                printf(" vacio");
            }
            preorden(raiz);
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

Nodo *buscar(Nodo *raiz, int clave) {
    while (raiz != NULL && raiz->clave != clave) {
        if (clave < raiz->clave) {
            raiz = raiz->izq;
        } else {
            raiz = raiz->der;
        }
    }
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

Nodo *eliminar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return NULL;
    }
    if (clave < raiz->clave) {
        raiz->izq = eliminar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = eliminar(raiz->der, clave);
    } else if (raiz->izq == NULL || raiz->der == NULL) {
        Nodo *hijo = raiz->izq;
        if (hijo == NULL) {
            hijo = raiz->der;
        }
        free(raiz);
        return hijo;
    } else {
        Nodo *s = raiz->der;
        while (s->izq != NULL) {
            s = s->izq;
        }
        raiz->clave = s->clave;
        raiz->der = eliminar(raiz->der, s->clave);
    }
    return raiz;
}

int main(void) {
    Nodo *raiz = NULL;
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d", &x);
            raiz = insertar(raiz, x);
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            scanf("%d", &x);
            if (buscar(raiz, x) == NULL) {
                printf("%d no esta\n", x);
            } else {
                raiz = eliminar(raiz, x);
            }
        } else if (strcmp(comando, "PREORDEN") == 0) {
            printf("Preorden:");
            if (raiz == NULL) {
                printf(" vacio");
            }
            preorden(raiz);
            printf("\n");
        }
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
La función baja como una búsqueda y, a la vuelta de cada llamada, reconecta el subárbol que pudo cambiar: `raiz->izq = eliminar(raiz->izq, clave)`. Así, cuando un nodo desaparece, su padre queda apuntando a lo que tomó su lugar sin necesidad de guardar punteros al padre.

El caso de un hijo cubre también el de la hoja, porque entonces el hijo es `NULL`. En el de dos hijos, el nodo no se libera: recibe la clave de su sucesor, y es el nodo del sucesor el que se elimina más abajo, donde tiene a lo más un hijo.

<!-- pasos -->
1. Baja hasta la clave. Al volver, cada nodo conecta de nuevo el lado por donde bajaste.
2. Si al nodo le falta algún hijo, el otro ocupa su lugar. Si no tiene ninguno, ese lugar queda vacío.
3. Si tiene los dos, busca la menor clave de su lado derecho y cópiala en el nodo.
4. Después elimina esa clave del lado derecho.
5. Devuelve siempre la raíz que quedó.

<!-- ojo -->
Guarda la dirección del hijo antes de liberar el nodo.

<!-- pregunta -->
```quiz
question: Se insertan 40, 20, 80, 60 y 90, en ese orden, y se elimina el 40. ¿Qué queda en la raíz?
options:
  - "20"
  - "60"
  - "80"
answer: 1
explain: Tiene dos hijos, y la menor clave de su lado derecho es 60.
```
