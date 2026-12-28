---
title: Insertar en una posición
difficulty: media
minutes: 15
tags:
  - listas enlazadas
summary: Inserta un dato en cualquier posición de una lista enlazada, de 0 hasta su tamaño.
hints:
  - Las posiciones válidas van de 0 a tamano. La posición 0 es pushFront y la posición tamano es pushBack, que ya están hechas.
  - text: Para una posición del medio, avanza hasta el nodo de la posición pos - 1. El nodo nuevo va justo después de él.
    after: 2
tests:
  - in: |-
      INSERTAR 0 5
      INSERTAR 1 9
      INSERTAR 1 7
      INSERTAR 5 1
      INSERTAR 0 3
      INSERTAR 4 8
    out: |
      Posicion invalida
      3 -> 5 -> 7 -> 9 -> 8 -> 99 -> NULL
      Tamano: 6
  - in: |-
      INSERTAR -1 4
      INSERTAR 1 4
    out: |
      Posicion invalida
      Posicion invalida
      99 -> NULL
      Tamano: 1
  - in: |-
      INSERTAR 0 1
      INSERTAR 1 2
      INSERTAR 2 3
      INSERTAR 3 4
      INSERTAR 2 0
      INSERTAR 6 0
      INSERTAR 5 6
    hidden: true
    out: |
      Posicion invalida
      1 -> 2 -> 0 -> 3 -> 4 -> 6 -> 99 -> NULL
      Tamano: 7
---

Completa `insertarEn`, que inserta `valor` para que quede en la posición `pos`, contando desde 0. Las posiciones válidas van de 0 (al comienzo) a `tamano` (al final). Si `pos` no es válida, no hace nada y devuelve 0; si inserta, devuelve 1.

`main` lee comandos `INSERTAR pos valor` hasta que se acabe la entrada, y muestra `Posicion invalida` cuando corresponde. Al final agrega un 99 con `pushBack`, para revisar la cola, y muestra la lista y su tamaño.

Con la entrada:

```
INSERTAR 0 5
INSERTAR 1 9
INSERTAR 1 7
INSERTAR 5 1
INSERTAR 0 3
INSERTAR 4 8
```

La salida es:

```output
Posicion invalida
3 -> 5 -> 7 -> 9 -> 8 -> 99 -> NULL
Tamano: 6
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo *cabeza;
    Nodo *cola;
    int tamano;
} Lista;

Lista *crearLista(void) {
    Lista *L = malloc(sizeof(Lista));
    L->cabeza = NULL;
    L->cola = NULL;
    L->tamano = 0;
    return L;
}

Nodo *crearNodo(int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    n->dato = dato;
    n->sig = NULL;
    return n;
}

void pushFront(Lista *L, int dato) {
    Nodo *n = crearNodo(dato);
    n->sig = L->cabeza;
    L->cabeza = n;
    if (L->cola == NULL) {
        L->cola = n;
    }
    L->tamano++;
}

void pushBack(Lista *L, int dato) {
    Nodo *n = crearNodo(dato);
    if (L->cola == NULL) {
        L->cabeza = n;
    } else {
        L->cola->sig = n;
    }
    L->cola = n;
    L->tamano++;
}

int insertarEn(Lista *L, int pos, int valor) {
    return 0;
}

void liberar(Lista *L) {
    Nodo *p = L->cabeza;
    while (p != NULL) {
        Nodo *sig = p->sig;
        free(p);
        p = sig;
    }
    free(L);
}

int main(void) {
    Lista *L = crearLista();
    char comando[20];
    int pos, valor;
    while (scanf("%19s %d %d", comando, &pos, &valor) == 3) {
        if (!insertarEn(L, pos, valor)) {
            printf("Posicion invalida\n");
        }
    }
    pushBack(L, 99);
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\nTamano: %d\n", L->tamano);
    liberar(L);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo *cabeza;
    Nodo *cola;
    int tamano;
} Lista;

Lista *crearLista(void) {
    Lista *L = malloc(sizeof(Lista));
    L->cabeza = NULL;
    L->cola = NULL;
    L->tamano = 0;
    return L;
}

Nodo *crearNodo(int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    n->dato = dato;
    n->sig = NULL;
    return n;
}

void pushFront(Lista *L, int dato) {
    Nodo *n = crearNodo(dato);
    n->sig = L->cabeza;
    L->cabeza = n;
    if (L->cola == NULL) {
        L->cola = n;
    }
    L->tamano++;
}

void pushBack(Lista *L, int dato) {
    Nodo *n = crearNodo(dato);
    if (L->cola == NULL) {
        L->cabeza = n;
    } else {
        L->cola->sig = n;
    }
    L->cola = n;
    L->tamano++;
}

int insertarEn(Lista *L, int pos, int valor) {
    if (pos < 0 || pos > L->tamano) {
        return 0;
    }
    if (pos == 0) {
        pushFront(L, valor);
    } else if (pos == L->tamano) {
        pushBack(L, valor);
    } else {
        Nodo *ant = L->cabeza;
        for (int i = 0; i < pos - 1; i++) {
            ant = ant->sig;
        }
        Nodo *n = crearNodo(valor);
        n->sig = ant->sig;
        ant->sig = n;
        L->tamano++;
    }
    return 1;
}

void liberar(Lista *L) {
    Nodo *p = L->cabeza;
    while (p != NULL) {
        Nodo *sig = p->sig;
        free(p);
        p = sig;
    }
    free(L);
}

int main(void) {
    Lista *L = crearLista();
    char comando[20];
    int pos, valor;
    while (scanf("%19s %d %d", comando, &pos, &valor) == 3) {
        if (!insertarEn(L, pos, valor)) {
            printf("Posicion invalida\n");
        }
    }
    pushBack(L, 99);
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\nTamano: %d\n", L->tamano);
    liberar(L);
    return 0;
}
```

<!-- explicacion -->
Los dos extremos ya tienen su función, y además son los que mueven la cabeza o la cola. Reutilizarlos deja un solo caso nuevo: el del medio, donde ni la cabeza ni la cola cambian.

Para insertar en la posición `pos` hay que llegar al nodo anterior, el de la posición `pos - 1`, porque en una lista simple un nodo solo se puede enganchar detrás de otro. El orden de las dos asignaciones importa: primero `n->sig = ant->sig` y después `ant->sig = n`. Al revés, se perdería el resto de la lista.

<!-- pasos -->
1. Si la posición es negativa o mayor que el tamaño, no hagas nada y avisa.
2. Si es el comienzo o el final, usa las funciones que ya están.
3. Si no, avanza hasta el nodo que va justo antes de esa posición.
4. Haz que el nuevo apunte al que seguía, y después, que el anterior apunte al nuevo.
5. Suma uno al tamaño.

<!-- ojo -->
Las funciones que ya están también cuentan el nodo nuevo. No lo cuentes dos veces.
