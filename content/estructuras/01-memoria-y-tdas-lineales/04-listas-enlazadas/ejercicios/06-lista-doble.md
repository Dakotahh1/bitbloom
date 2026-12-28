---
title: Tu propia lista doble
difficulty: dificil
minutes: 25
tags:
  - listas enlazadas
  - lista doble
  - casos borde
summary: Programa insertar después del actual y eliminar el actual en una lista doblemente enlazada.
hints:
  - 'insertarDespues: si no hay actual, usa pushBack. Si no, con a = actual y b = a->sig, el nodo nuevo queda entre los dos: n->ant = a, n->sig = b, a->sig = n y, si b existe, b->ant = n. Si b no existe, el nuevo es la cola.'
  - text: 'eliminarActual: el anterior de x pasa a apuntar a x->sig, o la cabeza si x no tiene anterior. El siguiente de x pasa a apuntar a x->ant, o la cola si x no tiene siguiente.'
    after: 2
  - text: Antes del free, el actual pasa a ser x->sig. Si x era el último, el actual queda en NULL.
    after: 3
tests:
  - in: |-
      AGREGAR 4
      AGREGAR 7
      AGREGAR 2
      PRIMERO
      SIGUIENTE
      MOSTRAR
      INSERTAR 5
      MOSTRAR
      ELIMINAR
      MOSTRAR
      SIGUIENTE
      ELIMINAR
      MOSTRAR
      INSERTAR 8
      PRIMERO
      ELIMINAR
      MOSTRAR
    out: |
      4 [7] 2 | 2 [7] 4
      4 [7] 5 2 | 2 5 [7] 4
      4 [5] 2 | 2 [5] 4
      4 5 | 5 4
      [5] 8 | 8 [5]
  - in: |-
      ELIMINAR
      MOSTRAR
      INSERTAR 1
      PRIMERO
      ELIMINAR
      MOSTRAR
      AGREGAR 3
      MOSTRAR
    out: |
      (vacia)
      (vacia)
      3 | 3
  - in: |-
      AGREGAR 1
      AGREGAR 2
      AGREGAR 3
      PRIMERO
      SIGUIENTE
      SIGUIENTE
      INSERTAR 4
      INSERTAR 5
      MOSTRAR
      ANTERIOR
      ANTERIOR
      ELIMINAR
      ELIMINAR
      MOSTRAR
      PRIMERO
      ELIMINAR
      ELIMINAR
      ELIMINAR
      ELIMINAR
      MOSTRAR
    hidden: true
    out: |
      1 2 [3] 5 4 | 4 5 [3] 2 1
      [3] 5 4 | 4 5 [3]
      (vacia)
---

Esta lista doblemente enlazada tiene un nodo **actual**, como `list.h`. La plantilla ya trae `pushBack`, `primero`, `siguiente`, `anterior` y `mostrar`. Completa dos funciones:

- `insertarDespues(L, dato)`: inserta un nodo justo después del actual, que no cambia. Si no hay actual, lo inserta al final.
- `eliminarActual(L)`: saca el actual y lo libera. El que lo seguía pasa a ser el actual, o no queda actual si era el último. Sin actual, no hace nada.

`main` lee comandos hasta que se acabe la entrada. `MOSTRAR` escribe la lista de ida y de vuelta, con el actual entre corchetes: así se revisan los punteros `sig` y también los `ant`.

Con la entrada:

```
AGREGAR 4
AGREGAR 7
AGREGAR 2
PRIMERO
SIGUIENTE
MOSTRAR
INSERTAR 5
MOSTRAR
ELIMINAR
MOSTRAR
SIGUIENTE
ELIMINAR
MOSTRAR
INSERTAR 8
PRIMERO
ELIMINAR
MOSTRAR
```

La salida es:

```output
4 [7] 2 | 2 [7] 4
4 [7] 5 2 | 2 5 [7] 4
4 [5] 2 | 2 [5] 4
4 5 | 5 4
[5] 8 | 8 [5]
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

Lista *crearLista(void) {
    Lista *L = malloc(sizeof(Lista));
    L->cabeza = NULL;
    L->cola = NULL;
    L->actual = NULL;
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

void primero(Lista *L) {
    L->actual = L->cabeza;
}

void siguiente(Lista *L) {
    if (L->actual != NULL) {
        L->actual = L->actual->sig;
    }
}

void anterior(Lista *L) {
    if (L->actual != NULL) {
        L->actual = L->actual->ant;
    }
}

void insertarDespues(Lista *L, int dato) {
}

void eliminarActual(Lista *L) {
}

void mostrar(Lista *L) {
    if (L->tamano == 0) {
        printf("(vacia)\n");
        return;
    }
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf(p == L->actual ? "[%d] " : "%d ", p->dato);
    }
    printf("|");
    for (Nodo *p = L->cola; p != NULL; p = p->ant) {
        printf(p == L->actual ? " [%d]" : " %d", p->dato);
    }
    printf("\n");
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
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0 && scanf("%d", &x) == 1) {
            pushBack(L, x);
        } else if (strcmp(comando, "INSERTAR") == 0 && scanf("%d", &x) == 1) {
            insertarDespues(L, x);
        } else if (strcmp(comando, "PRIMERO") == 0) {
            primero(L);
        } else if (strcmp(comando, "SIGUIENTE") == 0) {
            siguiente(L);
        } else if (strcmp(comando, "ANTERIOR") == 0) {
            anterior(L);
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            eliminarActual(L);
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(L);
        }
    }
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
    struct Nodo *ant;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo *cabeza;
    Nodo *cola;
    Nodo *actual;
    int tamano;
} Lista;

Lista *crearLista(void) {
    Lista *L = malloc(sizeof(Lista));
    L->cabeza = NULL;
    L->cola = NULL;
    L->actual = NULL;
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

void primero(Lista *L) {
    L->actual = L->cabeza;
}

void siguiente(Lista *L) {
    if (L->actual != NULL) {
        L->actual = L->actual->sig;
    }
}

void anterior(Lista *L) {
    if (L->actual != NULL) {
        L->actual = L->actual->ant;
    }
}

void insertarDespues(Lista *L, int dato) {
    if (L->actual == NULL) {
        pushBack(L, dato);
        return;
    }
    Nodo *a = L->actual;
    Nodo *b = a->sig;
    Nodo *n = crearNodo(dato);
    n->ant = a;
    n->sig = b;
    a->sig = n;
    if (b == NULL) {
        L->cola = n;
    } else {
        b->ant = n;
    }
    L->tamano++;
}

void eliminarActual(Lista *L) {
    Nodo *x = L->actual;
    if (x == NULL) {
        return;
    }
    if (x->ant == NULL) {
        L->cabeza = x->sig;
    } else {
        x->ant->sig = x->sig;
    }
    if (x->sig == NULL) {
        L->cola = x->ant;
    } else {
        x->sig->ant = x->ant;
    }
    L->actual = x->sig;
    free(x);
    L->tamano--;
}

void mostrar(Lista *L) {
    if (L->tamano == 0) {
        printf("(vacia)\n");
        return;
    }
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf(p == L->actual ? "[%d] " : "%d ", p->dato);
    }
    printf("|");
    for (Nodo *p = L->cola; p != NULL; p = p->ant) {
        printf(p == L->actual ? " [%d]" : " %d", p->dato);
    }
    printf("\n");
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
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0 && scanf("%d", &x) == 1) {
            pushBack(L, x);
        } else if (strcmp(comando, "INSERTAR") == 0 && scanf("%d", &x) == 1) {
            insertarDespues(L, x);
        } else if (strcmp(comando, "PRIMERO") == 0) {
            primero(L);
        } else if (strcmp(comando, "SIGUIENTE") == 0) {
            siguiente(L);
        } else if (strcmp(comando, "ANTERIOR") == 0) {
            anterior(L);
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            eliminarActual(L);
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(L);
        }
    }
    liberar(L);
    return 0;
}
```

<!-- explicacion -->
Cada función tiene un caso común y dos bordes. En `insertarDespues` el borde es que el actual sea la cola: no hay `b` al que actualizarle `ant`, y la cola pasa a ser el nodo nuevo. En `eliminarActual`, cada uno de los dos vecinos puede faltar, y cuando falta, el puntero que se actualiza es la cabeza o la cola de la lista.

Escribir las dos condiciones por separado cubre los cuatro casos: un nodo del medio, la cabeza, la cola y el único nodo, que es cabeza y cola a la vez. `MOSTRAR` recorre de vuelta para que un `ant` olvidado se note en la salida.

Esto es, casi línea por línea, lo que hacen `list_pushCurrent` y `list_popCurrent` dentro de `list.h`.

<!-- pasos -->
1. Para insertar sin actual, agrega al final y termina.
2. Si hay actual, el nuevo va entre él y el que lo sigue. Conecta los enlaces en los dos sentidos.
3. Si nadie seguía al actual, el nuevo es la cola.
4. Para eliminar, conecta entre sí a los vecinos del actual. Si falta uno, cambia la cabeza o la cola.
5. Mueve el actual al que seguía, libera el nodo y corrige el tamaño.

<!-- ojo -->
Anota cuál es el siguiente antes de liberar: ahí tiene que quedar el actual.

<!-- pregunta -->
```quiz
question: La lista es 4 [7] 2 y se inserta un 5. ¿Cuántos enlaces hay que escribir?
options:
  - "1"
  - "2"
  - "4"
answer: 2
explain: Los dos del nodo nuevo y uno de cada vecino.
```
