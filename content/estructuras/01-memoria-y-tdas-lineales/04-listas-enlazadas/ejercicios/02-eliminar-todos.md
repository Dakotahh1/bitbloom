---
title: Eliminar todas las apariciones
difficulty: media
minutes: 18
tags:
  - listas enlazadas
  - casos borde
summary: Saca de una lista enlazada todos los nodos con un valor, cuidando la cabeza y la cola.
hints:
  - Recorre con dos punteros, ant y p. Guarda p->sig antes de liberar p, porque después ya no puedes leerlo.
  - text: Si el nodo que sale es la cabeza, la nueva cabeza es su siguiente. Si no, ant->sig salta al siguiente. ant solo avanza cuando el nodo se queda.
    after: 2
  - text: Si el nodo que sale es la cola, la nueva cola es ant, que puede ser NULL si la lista quedó vacía.
    after: 3
tests:
  - in: |-
      7
      3 1 3 3 4 3 5
      2
      3
      5
    out: |
      Sin 3 (eliminados: 4): 1 -> 4 -> 5 -> NULL
      Sin 5 (eliminados: 1): 1 -> 4 -> NULL
      Con 99: 1 -> 4 -> 99 -> NULL
      Tamano: 3
  - in: |-
      3
      2 2 2
      1
      2
    out: |
      Sin 2 (eliminados: 3): NULL
      Con 99: 99 -> NULL
      Tamano: 1
  - in: |-
      4
      1 2 3 4
      2
      7
      1
    hidden: true
    out: |
      Sin 7 (eliminados: 0): 1 -> 2 -> 3 -> 4 -> NULL
      Sin 1 (eliminados: 1): 2 -> 3 -> 4 -> NULL
      Con 99: 2 -> 3 -> 4 -> 99 -> NULL
      Tamano: 4
  - in: |-
      6
      8 8 1 8 8 8
      1
      8
    hidden: true
    out: |
      Sin 8 (eliminados: 5): 1 -> NULL
      Con 99: 1 -> 99 -> NULL
      Tamano: 2
---

Completa `eliminarTodos`, que saca de la lista todos los nodos que guardan `valor`, libera esos nodos y devuelve cuántos sacó. La lista tiene que quedar con su cabeza, su cola y su tamaño correctos.

`main` lee `n` y los `n` datos de la lista, y después `q` valores para eliminar. Después de cada eliminación muestra cuántos nodos salieron y cómo quedó la lista. Al final agrega un 99 con `pushBack`, que solo funciona bien si la cola quedó en su lugar.

Con la entrada:

```
7
3 1 3 3 4 3 5
2
3
5
```

La salida es:

```output
Sin 3 (eliminados: 4): 1 -> 4 -> 5 -> NULL
Sin 5 (eliminados: 1): 1 -> 4 -> NULL
Con 99: 1 -> 4 -> 99 -> NULL
Tamano: 3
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

int eliminarTodos(Lista *L, int valor) {
    return 0;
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
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        pushBack(L, x);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int v;
        scanf("%d", &v);
        int sacados = eliminarTodos(L, v);
        printf("Sin %d (eliminados: %d): ", v, sacados);
        mostrar(L);
    }
    pushBack(L, 99);
    printf("Con 99: ");
    mostrar(L);
    printf("Tamano: %d\n", L->tamano);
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

int eliminarTodos(Lista *L, int valor) {
    int sacados = 0;
    Nodo *ant = NULL;
    Nodo *p = L->cabeza;
    while (p != NULL) {
        Nodo *sig = p->sig;
        if (p->dato == valor) {
            if (ant == NULL) {
                L->cabeza = sig;
            } else {
                ant->sig = sig;
            }
            if (p == L->cola) {
                L->cola = ant;
            }
            free(p);
            sacados++;
        } else {
            ant = p;
        }
        p = sig;
    }
    L->tamano -= sacados;
    return sacados;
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
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        pushBack(L, x);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int v;
        scanf("%d", &v);
        int sacados = eliminarTodos(L, v);
        printf("Sin %d (eliminados: %d): ", v, sacados);
        mostrar(L);
    }
    pushBack(L, 99);
    printf("Con 99: ");
    mostrar(L);
    printf("Tamano: %d\n", L->tamano);
    liberar(L);
    return 0;
}
```

<!-- explicacion -->
`ant` es el último nodo que se quedó en la lista. Cuando `p` sale, el enlace que hay que arreglar es el de `ant`, o la cabeza si todavía no se ha quedado ninguno. Por eso `ant` no avanza cuando se elimina: con `3 3` seguidos, el segundo también tiene que colgar de `ant`.

La cola solo cambia si sale el último nodo, y entonces pasa a ser `ant`. Si todos salieron, `ant` es `NULL` y la lista queda vacía con cabeza y cola en `NULL`, tal como la deja `crearLista`.

<!-- pasos -->
1. Recorre la lista con dos punteros: el nodo que miras y el último que se quedó antes de él.
2. Anota el siguiente antes de tocar nada.
3. Si hay que sacarlo, conecta al anterior con el siguiente. Si no había anterior, cambia la cabeza.
4. Si además era la cola, la cola pasa a ser el anterior.
5. Si el nodo se queda, él es ahora el anterior. Al final, corrige el tamaño.

<!-- ojo -->
Después de sacar un nodo, el anterior sigue siendo el mismo.
