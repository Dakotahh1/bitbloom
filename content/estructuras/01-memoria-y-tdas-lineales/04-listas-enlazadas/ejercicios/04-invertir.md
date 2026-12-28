---
title: Invertir sin copiar
difficulty: media
minutes: 15
tags:
  - listas enlazadas
  - punteros
summary: Da vuelta una lista enlazada cambiando solo los enlaces, sin crear nodos.
hints:
  - Recorre la lista con tres punteros, ant, p y sig. En cada paso, p->sig pasa a apuntar a ant.
  - text: Guarda sig = p->sig antes de cambiar p->sig, o perderás el resto de la lista. Después avanza ant = p y p = sig.
    after: 2
  - text: Al terminar, la vieja cabeza es la nueva cola, y ant es la nueva cabeza.
    after: 3
tests:
  - in: |-
      5
      1 2 3 4 5
    out: |
      1 -> 2 -> 3 -> 4 -> 5 -> NULL
      5 -> 4 -> 3 -> 2 -> 1 -> NULL
      5 -> 4 -> 3 -> 2 -> 1 -> 99 -> NULL
  - in: '0'
    out: |
      NULL
      NULL
      99 -> NULL
  - in: |-
      1
      42
    hidden: true
    out: |
      42 -> NULL
      42 -> NULL
      42 -> 99 -> NULL
  - in: |-
      2
      -3 8
    hidden: true
    out: |
      -3 -> 8 -> NULL
      8 -> -3 -> NULL
      8 -> -3 -> 99 -> NULL
---

Completa `invertir`, que da vuelta la lista **cambiando los enlaces**: no crees nodos nuevos ni cambies los datos de ningún nodo. La cabeza y la cola también se intercambian.

`main` lee `n` y los `n` datos, muestra la lista, la invierte y la vuelve a mostrar. Al final agrega un 99 con `pushBack`, que solo queda al final si la cola quedó bien.

Con la entrada:

```
5
1 2 3 4 5
```

La salida es:

```output
1 -> 2 -> 3 -> 4 -> 5 -> NULL
5 -> 4 -> 3 -> 2 -> 1 -> NULL
5 -> 4 -> 3 -> 2 -> 1 -> 99 -> NULL
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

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

void pushBack(Lista *L, int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    n->dato = dato;
    n->sig = NULL;
    if (L->cola == NULL) {
        L->cabeza = n;
    } else {
        L->cola->sig = n;
    }
    L->cola = n;
    L->tamano++;
}

void invertir(Lista *L) {
}

void mostrar(Lista *L) {
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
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
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        pushBack(L, x);
    }
    mostrar(L);
    invertir(L);
    mostrar(L);
    pushBack(L, 99);
    mostrar(L);
    liberar(L);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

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

void pushBack(Lista *L, int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    n->dato = dato;
    n->sig = NULL;
    if (L->cola == NULL) {
        L->cabeza = n;
    } else {
        L->cola->sig = n;
    }
    L->cola = n;
    L->tamano++;
}

void invertir(Lista *L) {
    Nodo *ant = NULL;
    Nodo *p = L->cabeza;
    L->cola = L->cabeza;
    while (p != NULL) {
        Nodo *sig = p->sig;
        p->sig = ant;
        ant = p;
        p = sig;
    }
    L->cabeza = ant;
}

void mostrar(Lista *L) {
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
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
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        pushBack(L, x);
    }
    mostrar(L);
    invertir(L);
    mostrar(L);
    pushBack(L, 99);
    mostrar(L);
    liberar(L);
    return 0;
}
```

<!-- explicacion -->
En cada paso, el nodo `p` deja de apuntar hacia adelante y pasa a apuntar al anterior. Los tres punteros avanzan juntos:

```text
NULL <- 1    2 -> 3 -> NULL
        ant  p    sig
```

`sig` existe porque, en cuanto `p->sig` cambia, ya no hay forma de llegar al resto de la lista. Cuando `p` llega a `NULL`, `ant` es el que era el último nodo, la nueva cabeza. Con la lista vacía el ciclo no corre y cabeza y cola siguen en `NULL`.

<!-- pasos -->
1. La cabeza de ahora va a ser la cola: anótala.
2. Recorre con tres punteros: el anterior, el que miras y el que sigue.
3. En cada vuelta, anota el que sigue, haz que el que miras apunte hacia atrás y avanza.
4. Cuando no quede ninguno, el anterior es la nueva cabeza.

<!-- ojo -->
Si das vuelta un enlace sin haber anotado el que sigue, pierdes el resto de la lista.

<!-- pregunta -->
```quiz
question: La lista es 1 -> 2 -> 3 y ya diste vuelta los dos primeros enlaces. ¿A dónde apunta el nodo 1?
options:
  - Al 2
  - A NULL
  - Al 3
answer: 1
explain: Va a ser el último, y después de él no hay nada.
```
