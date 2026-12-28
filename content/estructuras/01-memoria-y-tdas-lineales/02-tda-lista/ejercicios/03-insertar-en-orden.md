---
title: Insertar en orden
difficulty: media
minutes: 15
tags:
  - list.h
  - list_pushCurrent
summary: Mantén una lista ordenada insertando cada número en su lugar.
hints:
  - Si la lista está vacía o el número es menor que el primero, va con list_pushFront.
  - text: Si no, avanza mientras el siguiente sea menor o igual al número. Cuando pares, el número va justo después del actual, con list_pushCurrent.
    after: 2
  - text: Para mirar el siguiente sin perder tu lugar, avanza con list_next y, si te pasaste, vuelve con list_prev.
    after: 3
tests:
  - in: 5 2 9 2 7 0
    out: |
      2 2 5 7 9
  - in: 1 0
    out: |
      1
  - in: 9 8 7 6 5 0
    hidden: true
    out: |
      5 6 7 8 9
  - in: -4 10 -8 3 3 0
    hidden: true
    out: |
      -8 -4 3 3 10
---

Lee enteros hasta que llegue un `0`, que no cuenta como dato. Cada número se inserta en una lista **en su lugar**, para que la lista esté siempre ordenada de menor a mayor. No la ordenes al final: inserta cada número donde corresponde.

Completa `insertarOrdenado` y muestra la lista final.

Con la entrada `5 2 9 2 7 0`:

```output
2 2 5 7 9
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

void insertarOrdenado(List *L, int valor) {
}

int main(void) {
    List *L = list_create();
    int v;
    scanf("%d", &v);
    while (v != 0) {
        insertarOrdenado(L, v);
        scanf("%d", &v);
    }

    int primero = 1;
    for (int *x = list_first(L); x != NULL; x = list_next(L)) {
        printf(primero ? "%d" : " %d", *x);
        primero = 0;
    }
    printf("\n");

    int *x;
    while ((x = list_popFront(L)) != NULL) {
        free(x);
    }
    list_destroy(L);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

void insertarOrdenado(List *L, int valor) {
    int *x = list_first(L);
    if (x == NULL || valor < *x) {
        list_pushFront(L, nuevoEntero(valor));
        return;
    }
    /* Avanza mientras el siguiente siga siendo menor o igual. */
    int *sig = list_next(L);
    while (sig != NULL && *sig <= valor) {
        sig = list_next(L);
    }
    if (sig == NULL) {
        list_pushBack(L, nuevoEntero(valor));
    } else {
        list_prev(L);
        list_pushCurrent(L, nuevoEntero(valor));
    }
}

int main(void) {
    List *L = list_create();
    int v;
    scanf("%d", &v);
    while (v != 0) {
        insertarOrdenado(L, v);
        scanf("%d", &v);
    }

    int primero = 1;
    for (int *x = list_first(L); x != NULL; x = list_next(L)) {
        printf(primero ? "%d" : " %d", *x);
        primero = 0;
    }
    printf("\n");

    int *x;
    while ((x = list_popFront(L)) != NULL) {
        free(x);
    }
    list_destroy(L);
    return 0;
}
```

<!-- explicacion -->
Hay tres lugares posibles: al comienzo, si el número es menor que el primero; al final, si ninguno es mayor; o en medio, justo después del último que es menor o igual. Para el caso del medio, el ciclo se detiene en el primer dato mayor y `list_prev` vuelve un paso, así `list_pushCurrent` lo deja delante de ese dato.

Con `<=` los repetidos quedan en el orden en que llegaron, después de los iguales que ya estaban.

<!-- pasos -->
1. Si la lista está vacía, o el número es menor que el primero, va al comienzo.
2. Si no, avanza mientras el que viene no sea mayor que él.
3. Si llegaste al final, agrégalo ahí.
4. Si no, vuelve un paso e insértalo después de ese.

<!-- ojo -->
La lista inserta después del actual, y no antes.

<!-- pregunta -->
```quiz
question: ¿Por qué un número menor que todos es un caso aparte?
options:
  - Porque no se puede guardar
  - Porque antes del primero no hay ninguno después del cual insertar
  - Porque hay que ordenar la lista de nuevo
answer: 1
explain: Para ese caso está la operación que inserta al comienzo.
```
