---
title: Listas circulares y dos punteros
minutes: 14
---

## Listas circulares

En una lista **circular**, el último nodo no apunta a `NULL` sino al primero. No tiene fin: desde cualquier nodo se puede dar la vuelta completa. Sirve para todo lo que va en ronda, como los turnos de un juego de mesa o una playlist en modo repetir.

```text
+--> [ 1 ] --> [ 2 ] --> [ 3 ] --+
|                                |
+--------------------------------+
```

Basta con guardar un puntero al **último** nodo: el primero es `ultimo->sig`, así que un solo puntero da acceso a los dos extremos.

Como nunca aparece `NULL`, un recorrido parte en el primero y se detiene al volver a él. Un `do while` es cómodo para eso, porque revisa la condición después de la primera vuelta:

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

/* Agrega al final y devuelve el nuevo último. */
Nodo *agregar(Nodo *ultimo, int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    n->dato = dato;
    if (ultimo == NULL) {
        n->sig = n;                /* un solo nodo: se apunta a sí mismo */
    } else {
        n->sig = ultimo->sig;      /* el nuevo apunta al primero */
        ultimo->sig = n;
    }
    return n;
}

int main(void) {
    Nodo *ultimo = NULL;
    for (int i = 1; i <= 4; i++) {
        ultimo = agregar(ultimo, i);
    }

    Nodo *p = ultimo->sig;
    do {
        printf("%d ", p->dato);
        p = p->sig;
    } while (p != ultimo->sig);
    printf("\n");

    /* Dos vueltas y media, contando pasos. */
    p = ultimo->sig;
    for (int i = 0; i < 10; i++) {
        printf("%d ", p->dato);
        p = p->sig;
    }
    printf("\n");

    /* Para liberar, se corta el círculo y se libera como una lista normal. */
    Nodo *primero = ultimo->sig;
    ultimo->sig = NULL;
    while (primero != NULL) {
        Nodo *sig = primero->sig;
        free(primero);
        primero = sig;
    }
    return 0;
}
```

```output
1 2 3 4
1 2 3 4 1 2 3 4 1 2
```

Para sacar el nodo que sigue a `p`, se salta: `x = p->sig; p->sig = x->sig; free(x);`. Si `x` era el último, el nuevo último es `p`, y si `x` era el único nodo, la lista queda vacía.

```pip
idea: En una lista circular no hay final. Antes de recorrerla, decide cómo vas a saber que ya diste la vuelta.
question: ¿Qué pasa si la recorres como siempre, hasta encontrar NULL?
options:
  - Muestra cada dato una vez
  - No termina nunca
  - No muestra nada
answer: 1
explain: El último apunta al primero, así que NULL no aparece.
```

## Dos punteros a distinta velocidad

Algunas preguntas sobre una lista se responden en una sola pasada con dos punteros que avanzan a ritmos distintos. Para encontrar el nodo del medio sin conocer el tamaño, `lento` avanza de a uno y `rapido` de a dos: cuando `rapido` llega al final, `lento` va en la mitad.

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

Nodo *medio(Nodo *cabeza) {
    Nodo *lento = cabeza, *rapido = cabeza;
    while (rapido != NULL && rapido->sig != NULL) {
        lento = lento->sig;
        rapido = rapido->sig->sig;
    }
    return lento;
}

Nodo *cadena(int n) {
    Nodo *cabeza = NULL;
    for (int i = n; i >= 1; i--) {
        Nodo *nuevo = malloc(sizeof(Nodo));
        nuevo->dato = i;
        nuevo->sig = cabeza;
        cabeza = nuevo;
    }
    return cabeza;
}

void liberar(Nodo *p) {
    while (p != NULL) {
        Nodo *sig = p->sig;
        free(p);
        p = sig;
    }
}

int main(void) {
    for (int n = 5; n <= 6; n++) {
        Nodo *c = cadena(n);
        printf("Con %d nodos, el medio es %d\n", n, medio(c)->dato);
        liberar(c);
    }
    return 0;
}
```

```output
Con 5 nodos, el medio es 3
Con 6 nodos, el medio es 4
```

Con una cantidad par queda en el segundo de los dos del medio.

```pip
idea: Dos punteros que avanzan distinto miden sin contar. Sirve cuando no quieres recorrer la lista dos veces.
```

La misma idea detecta **ciclos**. Si por un error un `sig` apunta hacia atrás, un recorrido normal no termina nunca. Con dos punteros, en cambio, el rápido entra al ciclo, da vueltas y termina alcanzando al lento: si alguna vez apuntan al mismo nodo, hay un ciclo. Si el rápido llega a `NULL`, no lo hay. Lo vas a programar en los ejercicios.

```quiz
question: "En una lista circular guardas solo un puntero al último nodo. ¿Cómo llegas al primero?"
options:
  - "Recorriendo desde el último hasta encontrar NULL"
  - "Con ultimo->sig"
  - "No se puede sin otro puntero"
answer: 1
explain: "En una lista circular el último apunta al primero, así que ultimo->sig es el primero."
```

```quiz
question: "Con lento de a uno y rapido de a dos, en una lista de 7 nodos, ¿en qué nodo queda lento?"
options:
  - "En el 3"
  - "En el 4"
  - "En el 7"
answer: 1
explain: "rapido pasa por los nodos 1, 3, 5 y 7, y se detiene porque el 7 no tiene siguiente. En esas tres vueltas, lento llega al nodo 4."
```
