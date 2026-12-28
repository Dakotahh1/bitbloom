---
title: Fuera los negativos
difficulty: facil
minutes: 10
tags:
  - list.h
  - list_popCurrent
summary: Recorre una lista y saca los negativos con list_popCurrent.
hints:
  - Recorre con un while. Si el actual es negativo, sácalo con list_popCurrent y libera el puntero que devuelve.
  - text: Después de list_popCurrent no avances con list_next, porque el siguiente ya quedó como actual. Léelo con list_current.
    after: 2
tests:
  - in: 4 -1 -7 9 -2 0
    out: |
      Sacados: 3
      Lista: 4 9
  - in: 5 6 0
    out: |
      Sacados: 0
      Lista: 5 6
  - in: -3 -3 -3 0
    hidden: true
    out: |
      Sacados: 3
      Lista: vacia
  - in: '0'
    hidden: true
    out: |
      Sacados: 0
      Lista: vacia
---

Lee enteros hasta que llegue un `0`, que no cuenta como dato, y guárdalos en una lista. Después recorre la lista **una vez** y saca los negativos con `list_popCurrent`.

Muestra cuántos se sacaron y la lista que quedó. Si quedó vacía, muestra `Lista: vacia`.

Con la entrada `4 -1 -7 9 -2 0`:

```output
Sacados: 3
Lista: 4 9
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

int main(void) {
    List *L = list_create();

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

int main(void) {
    List *L = list_create();
    int v;
    scanf("%d", &v);
    while (v != 0) {
        list_pushBack(L, nuevoEntero(v));
        scanf("%d", &v);
    }

    int sacados = 0;
    int *x = list_first(L);
    while (x != NULL) {
        if (*x < 0) {
            free(list_popCurrent(L));
            sacados++;
            x = list_current(L);
        } else {
            x = list_next(L);
        }
    }

    printf("Sacados: %d\n", sacados);
    if (list_size(L) == 0) {
        printf("Lista: vacia\n");
    } else {
        printf("Lista:");
        for (x = list_first(L); x != NULL; x = list_next(L)) {
            printf(" %d", *x);
        }
        printf("\n");
    }

    while ((x = list_popFront(L)) != NULL) {
        free(x);
    }
    list_destroy(L);
    return 0;
}
```

<!-- explicacion -->
El recorrido tiene dos caminos: si saca el actual, el siguiente ya quedó como actual y se lee con `list_current`; si no, avanza con `list_next`. Con tres negativos seguidos, como en `-3 -3 -3`, avanzar después de sacar se saltaría la mitad.

`list_popCurrent` devuelve el puntero que guardaba la lista. Si no lo liberas, ese entero queda en el heap sin que nadie lo pueda alcanzar.

<!-- pasos -->
1. Lee hasta el 0 y guarda cada número en la lista.
2. Parte en el primero y mira cada dato una sola vez.
3. Si es negativo, sácalo, cuéntalo y sigue con el que quedó como actual.
4. Si no, avanza.
5. Muestra la cuenta y lo que quedó, o el mensaje de la lista vacía.

<!-- ojo -->
Prueba con dos negativos seguidos: es el caso que más falla.

<!-- pregunta -->
```quiz
question: Llegan -4 y después 0. ¿Qué dice la segunda línea?
options:
  - "Lista: 0"
  - "Lista: vacia"
  - "Lista: -4"
answer: 1
explain: Se sacó el único dato que había, y el 0 no se guarda.
```
