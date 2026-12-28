---
title: Sin repetidos
difficulty: media
minutes: 15
tags:
  - list.h
  - list_popCurrent
summary: Deja solo la primera aparición de cada número, usando una segunda lista de vistos.
hints:
  - Recorre la lista de datos. Para saber si un número ya apareció, búscalo en otra lista, la de vistos, que es una lista distinta y tiene su propio actual.
  - text: Si ya estaba en vistos, sácalo con list_popCurrent. Si no, agrégalo a vistos y avanza.
    after: 2
  - text: La lista de vistos puede guardar los mismos punteros que la de datos. Así, al final, solo se liberan los datos una vez.
    after: 3
tests:
  - in: 3 1 3 2 1 3 0
    out: |
      3 1 2
      Repetidos: 3
  - in: 7 7 7 0
    out: |
      7
      Repetidos: 2
  - in: 1 2 3 4 0
    hidden: true
    out: |
      1 2 3 4
      Repetidos: 0
  - in: -1 5 -1 5 -1 0
    hidden: true
    out: |
      -1 5
      Repetidos: 3
---

Lee enteros hasta que llegue un `0`, que no cuenta como dato, y guárdalos en una lista. Después saca de la lista los repetidos: de cada número queda solo su **primera** aparición, en el orden original.

Escribe una función `contiene(List *L, int valor)` que diga si un número está en una lista. Úsala con una segunda lista donde vas guardando los números que ya viste. No la uses sobre la lista que estás recorriendo: tiene un solo actual, y buscar en ella haría que el recorrido pierda su lugar.

Con la entrada `3 1 3 2 1 3 0`:

```output
3 1 2
Repetidos: 3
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
    List *datos = list_create();
    List *vistos = list_create();

    list_destroy(datos);
    list_destroy(vistos);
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

int contiene(List *L, int valor) {
    for (int *x = list_first(L); x != NULL; x = list_next(L)) {
        if (*x == valor) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    List *datos = list_create();
    List *vistos = list_create();
    int v;
    scanf("%d", &v);
    while (v != 0) {
        list_pushBack(datos, nuevoEntero(v));
        scanf("%d", &v);
    }

    int repetidos = 0;
    int *x = list_first(datos);
    while (x != NULL) {
        if (contiene(vistos, *x)) {
            free(list_popCurrent(datos));
            repetidos++;
            x = list_current(datos);
        } else {
            list_pushBack(vistos, x);
            x = list_next(datos);
        }
    }

    int primero = 1;
    for (x = list_first(datos); x != NULL; x = list_next(datos)) {
        printf(primero ? "%d" : " %d", *x);
        primero = 0;
    }
    printf("\nRepetidos: %d\n", repetidos);

    while ((x = list_popFront(datos)) != NULL) {
        free(x);
    }
    list_destroy(datos);
    list_destroy(vistos);
    return 0;
}
```

<!-- explicacion -->
Hay dos recorridos a la vez, pero sobre listas distintas: el de afuera avanza por `datos` y `contiene` recorre `vistos`. Cada lista tiene su propio actual, así que no se estorban.

`vistos` guarda los mismos punteros que quedaron en `datos`, sin copiarlos. Por eso al final se liberan los enteros solo desde `datos` y `vistos` se destruye sin tocar sus datos.

Esta solución revisa todos los vistos por cada dato. Con 10 números no importa; con 100 000 sí, y en el segundo módulo vas a ver un TDA que responde "¿ya lo vi?" sin recorrer nada.

<!-- pasos -->
1. Guarda los números en la primera lista.
2. Escribe la función que recorre una lista y dice si un valor está en ella.
3. Recorre la primera. Si el número ya está entre los vistos, sácalo y cuéntalo.
4. Si no está, agrégalo a los vistos y avanza.
5. Muestra lo que quedó y cuántos sacaste.

<!-- ojo -->
Si las dos listas comparten los mismos punteros, los datos se liberan una sola vez.
