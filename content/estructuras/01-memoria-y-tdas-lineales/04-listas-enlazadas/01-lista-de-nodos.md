---
title: Una lista hecha de nodos
minutes: 15
---

En el tema de memoria armaste cadenas de nodos con un puntero a la cabeza. Para que esa cadena sea un TDA, falta envolverla: un struct `Lista` que guarde la cabeza, la cola y el tamaño, y funciones que sean las únicas que tocan los nodos.

```c
typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

typedef struct {
    Nodo *cabeza;
    Nodo *cola;
    int tamano;
} Lista;
```

```text
Lista: cabeza   cola   tamano = 3
         |        |
         |        +---------------------+
         v                              v
      [ 4 | o-]--> [ 7 | o-]--> [ 2 | NULL ]
```

El programa que usa la lista solo ve un `Lista *` y las funciones; nunca toca `sig`. Así funciona `list.h`, con la diferencia de que sus nodos guardan `void *` en vez de `int`.

## Crear, agregar y sacar

```c run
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
        L->cola = n;               /* era la lista vacía */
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

/* La lista no debe estar vacía: quien la llama revisa tamano. */
int popFront(Lista *L) {
    Nodo *primero = L->cabeza;
    int dato = primero->dato;
    L->cabeza = primero->sig;
    if (L->cabeza == NULL) {
        L->cola = NULL;            /* quedó vacía */
    }
    free(primero);
    L->tamano--;
    return dato;
}

void mostrar(Lista *L) {
    for (Nodo *p = L->cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL (%d)\n", L->tamano);
}

int main(void) {
    Lista *L = crearLista();
    pushBack(L, 7);
    pushBack(L, 2);
    pushFront(L, 4);
    mostrar(L);

    int sacado = popFront(L);
    printf("Saco %d\n", sacado);
    mostrar(L);

    while (L->tamano > 0) {
        popFront(L);
    }
    free(L);
    return 0;
}
```

```output
4 -> 7 -> 2 -> NULL (3)
Saco 4
7 -> 2 -> NULL (2)
```

Los dos comentarios marcan los casos borde. Cuando `pushFront` recibe una lista vacía, el nodo nuevo también es la cola. Cuando `popFront` deja la lista vacía, la cola también tiene que quedar en `NULL`: si no, seguiría apuntando al nodo liberado y el siguiente `pushBack` escribiría en memoria que ya no es tuya.

```pip
idea: Prueba cada operación con la lista vacía, con un solo nodo y con varios. Ahí aparecen casi todos los errores.
question: En una lista de un solo nodo, ¿a dónde apuntan la cabeza y la cola?
options:
  - Las dos a NULL
  - Las dos al mismo nodo
  - La cabeza al nodo, y la cola a NULL
answer: 1
explain: Ese nodo es el primero y también el último.
```

## Cuánto cuesta cada operación

| Operación               | Trabajo                                       |
| ----------------------- | --------------------------------------------- |
| `pushFront`             | Unos pocos pasos, sin importar el tamaño      |
| `pushBack` con cola     | Unos pocos pasos                              |
| `popFront`              | Unos pocos pasos                              |
| `popBack`               | Recorre toda la lista                         |
| Buscar un valor         | Recorre toda la lista en el peor caso         |
| Llegar a la posición i  | Recorre i nodos                               |

`popBack` es la operación incómoda: para que el penúltimo pase a ser la cola hay que encontrarlo, y en una lista simple la única forma es partir desde la cabeza. La siguiente lección resuelve eso con un puntero más en cada nodo.

```pip
idea: "En una lista enlazada no hay índices: para llegar a un nodo se pasa por todos los anteriores."
question: Un programa lee muchas veces el dato de la posición 500. ¿Qué le conviene?
options:
  - Una lista enlazada
  - Un arreglo
  - Da lo mismo
answer: 1
explain: En un arreglo se llega directo a cualquier casilla.
```

En el tema de complejidad vas a ponerle nombre a esta diferencia: unas operaciones cuestan lo mismo con 10 nodos que con un millón, y otras crecen con la lista.

```quiz
question: "popFront saca el único nodo de la lista y no actualiza cola. ¿Qué pasa en el siguiente pushBack?"
options:
  - "Nada, funciona bien"
  - "Escribe en el nodo que ya se liberó"
  - "Agrega el nodo al comienzo"
answer: 1
explain: "cola sigue apuntando al nodo liberado, y pushBack hace cola->sig = n sobre esa memoria."
```

```quiz
question: ¿Por qué popBack recorre la lista en una lista simplemente enlazada?
options:
  - "Para encontrar el penúltimo nodo, que será la nueva cola"
  - "Para contar los nodos"
  - "Para encontrar la cabeza"
answer: 0
explain: "El último nodo no sabe quién lo apunta. Hay que buscar desde la cabeza el nodo cuyo sig es la cola."
```
