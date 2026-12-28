---
title: Listas doblemente enlazadas
minutes: 16
---

En una lista simple cada nodo conoce solo al siguiente: para sacar el último hay que buscar el penúltimo desde la cabeza, y retroceder es imposible. Una lista **doblemente enlazada** le agrega a cada nodo un puntero al anterior.

```c
typedef struct Nodo {
    int dato;
    struct Nodo *ant;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo *cabeza;
    Nodo *cola;
    Nodo *actual;
    int tamano;
} Lista;
```

```text
         cabeza                      cola
           |                          |
           v                          v
NULL <-- [ 4 ] <--> [ 7 ] <--> [ 2 ] --> NULL
                      ^
                    actual
```

Esta es la estructura que hay dentro de `list.h`: los nodos guardan `void *`, pero los punteros son los mismos, incluido `actual`.

## Agregar al final y sacar el último

Cada nodo tiene dos enlaces, y hay que mantener los dos. A cambio, el penúltimo ya no se busca: es `cola->ant`.

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *ant;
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
    n->ant = NULL;
    n->sig = NULL;
    return n;
}

void pushBack(Lista *L, int dato) {
    Nodo *n = crearNodo(dato);
    if (L->cola == NULL) {
        L->cabeza = n;
    } else {
        n->ant = L->cola;
        L->cola->sig = n;
    }
    L->cola = n;
    L->tamano++;
}

/* La lista no debe estar vacía. */
int popBack(Lista *L) {
    Nodo *ultimo = L->cola;
    int dato = ultimo->dato;
    L->cola = ultimo->ant;
    if (L->cola == NULL) {
        L->cabeza = NULL;
    } else {
        L->cola->sig = NULL;
    }
    free(ultimo);
    L->tamano--;
    return dato;
}

int main(void) {
    Lista *L = crearLista();
    pushBack(L, 4);
    pushBack(L, 7);
    pushBack(L, 2);

    printf("Ida:");
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf(" %d", p->dato);
    }
    printf("\nVuelta:");
    for (Nodo *p = L->cola; p != NULL; p = p->ant) {
        printf(" %d", p->dato);
    }
    printf("\n");

    int sacado = popBack(L);
    printf("Saco %d, quedan %d\n", sacado, L->tamano);

    while (L->tamano > 0) {
        popBack(L);
    }
    free(L);
    return 0;
}
```

```output
Ida: 4 7 2
Vuelta: 2 7 4
Saco 2, quedan 2
```

## Insertar y eliminar en medio

Para insertar un nodo `n` después de `a`, cuando `b` es el que seguía a `a`, se actualizan cuatro punteros:

```text
antes:    a <--> b
después:  a <--> n <--> b

n->ant = a;   n->sig = b;   a->sig = n;   b->ant = n;
```

Si `a` era la cola, no hay `b`: el último paso no se hace y el nodo nuevo pasa a ser la cola.

```pip
idea: Primero conecta el nodo nuevo con sus vecinos, y después cambia a los vecinos. En ese orden nunca pierdes el resto de la lista.
question: Lo primero que haces es a->sig = n, y no habías guardado b. ¿Qué pasa?
options:
  - Nada, el orden no importa
  - Ya no puedes llegar a b desde a
  - Se pierde el nodo nuevo
answer: 1
explain: a->sig era el camino hacia b, y lo acabas de cambiar.
```

Para eliminar un nodo `x` que está entre `a` y `b`, basta con que sus vecinos se apunten entre sí:

```text
antes:    a <--> x <--> b
después:  a <--> b

a->sig = b;   b->ant = a;   free(x);
```

Si `x` era la cabeza no hay `a`, y la nueva cabeza es `b`; si era la cola no hay `b`, y la nueva cola es `a`. Además, si `x` era el actual, el actual tiene que moverse antes del `free`: en `list.h`, pasa al nodo siguiente.

> [!TIP]
> Esos casos borde son la mayor fuente de errores con listas dobles. Antes de programar, dibuja los nodos y tacha cada flecha que cambia, para una lista de un nodo, para la cabeza, para la cola y para un nodo del medio.

```quiz
question: "Para eliminar un nodo x del medio de una lista doble, ¿cuántos punteros de otros nodos cambian?"
options:
  - "Uno"
  - "Dos"
  - "Cuatro"
answer: 1
explain: "El anterior pasa a apuntar al siguiente (a->sig) y el siguiente al anterior (b->ant). Los punteros de x no importan, porque se libera."
```

```quiz
question: En una lista doble con cola, ¿cuánto trabajo hace popBack?
options:
  - "Recorre toda la lista"
  - "Unos pocos pasos, sin importar el tamaño"
answer: 1
explain: "El penúltimo es cola->ant, así que no hay que buscarlo."
```
