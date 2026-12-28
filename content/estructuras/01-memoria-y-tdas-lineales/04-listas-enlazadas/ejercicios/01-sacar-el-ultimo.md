---
title: Sacar el último
difficulty: facil
minutes: 12
tags:
  - listas enlazadas
  - casos borde
summary: Programa popBack en una lista simplemente enlazada, buscando el penúltimo nodo.
hints:
  - Si la cabeza y la cola son el mismo nodo, la lista queda vacía. Deja cabeza y cola en NULL.
  - text: Si no, avanza un puntero p desde la cabeza mientras p->sig no sea la cola. Ese p es el penúltimo, la nueva cola.
    after: 2
  - text: Guarda el dato antes de liberar el nodo, corta el enlace con p->sig = NULL y resta 1 al tamaño.
    after: 3
tests:
  - in: |-
      AGREGAR 4
      AGREGAR 7
      AGREGAR 2
      QUITAR
      AGREGAR 9
      QUITAR
      QUITAR
    out: |
      Sale 2
      Sale 9
      Sale 7
      4 -> NULL
      Tamano: 1
  - in: |-
      QUITAR
      AGREGAR 5
      QUITAR
      QUITAR
      AGREGAR 6
      AGREGAR 8
    out: |
      Lista vacia
      Sale 5
      Lista vacia
      6 -> 8 -> NULL
      Tamano: 2
  - in: |-
      AGREGAR 1
      AGREGAR 2
      AGREGAR 3
      AGREGAR 4
      QUITAR
      QUITAR
      QUITAR
      QUITAR
      AGREGAR 10
      AGREGAR 20
      QUITAR
    hidden: true
    out: |
      Sale 4
      Sale 3
      Sale 2
      Sale 1
      Sale 20
      10 -> NULL
      Tamano: 1
---

La lista de la lección guarda cabeza, cola y tamaño. Completa `popBack`, que saca el último nodo y devuelve su dato. Solo se llama con la lista no vacía.

`main` lee comandos hasta que se acabe la entrada: `AGREGAR x` agrega `x` al final y `QUITAR` saca el último, o muestra `Lista vacia` si no hay nada. Al final muestra la lista y su tamaño.

Con la entrada:

```
AGREGAR 4
AGREGAR 7
AGREGAR 2
QUITAR
AGREGAR 9
QUITAR
QUITAR
```

La salida es:

```output
Sale 2
Sale 9
Sale 7
4 -> NULL
Tamano: 1
```

Prueba también qué pasa al vaciar la lista y volver a agregar: es el caso que más falla.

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

int popBack(Lista *L) {
    return 0;
}

void mostrar(Lista *L) {
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\nTamano: %d\n", L->tamano);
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
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0) {
            int x;
            scanf("%d", &x);
            pushBack(L, x);
        } else if (strcmp(comando, "QUITAR") == 0) {
            if (L->tamano == 0) {
                printf("Lista vacia\n");
            } else {
                printf("Sale %d\n", popBack(L));
            }
        }
    }
    mostrar(L);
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

int popBack(Lista *L) {
    Nodo *ultimo = L->cola;
    int dato = ultimo->dato;
    if (L->cabeza == ultimo) {
        L->cabeza = NULL;
        L->cola = NULL;
    } else {
        Nodo *p = L->cabeza;
        while (p->sig != ultimo) {
            p = p->sig;
        }
        p->sig = NULL;
        L->cola = p;
    }
    free(ultimo);
    L->tamano--;
    return dato;
}

void mostrar(Lista *L) {
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\nTamano: %d\n", L->tamano);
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
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0) {
            int x;
            scanf("%d", &x);
            pushBack(L, x);
        } else if (strcmp(comando, "QUITAR") == 0) {
            if (L->tamano == 0) {
                printf("Lista vacia\n");
            } else {
                printf("Sale %d\n", popBack(L));
            }
        }
    }
    mostrar(L);
    liberar(L);
    return 0;
}
```

<!-- explicacion -->
Hay dos casos. Si la lista tiene un solo nodo, la cabeza también se va y la lista queda vacía. Si tiene más, el ciclo busca el nodo cuyo `sig` es la cola: ese es el penúltimo, que pasa a ser la cola y deja de apuntar al nodo que se libera.

El segundo ejemplo revisa justo ese borde: después de sacar el único nodo, `cabeza` y `cola` tienen que quedar en `NULL`, o el siguiente `AGREGAR` encadenaría el nodo nuevo a memoria liberada. El ciclo para encontrar el penúltimo hace que `popBack` cueste tanto como el largo de la lista.

<!-- pasos -->
1. Anota el último nodo y su dato.
2. Si es el único, la lista queda vacía: ni la cabeza ni la cola apuntan a nadie.
3. Si no, parte en la cabeza y avanza hasta el que apunta al último.
4. Ese pasa a ser la cola, y después de él ya no hay nada.
5. Libera el nodo, descuenta uno del tamaño y devuelve el dato.

<!-- ojo -->
El dato se anota antes de liberar el nodo.
