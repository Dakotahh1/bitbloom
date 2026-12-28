---
title: Recorrer, insertar y eliminar
minutes: 15
---

La lista recuerda un dato **actual**, como el dedo que pones en una lista de compras para no perderte. Casi todas las operaciones trabajan alrededor de ese dedo.

## Las operaciones completas

| Operación                     | Qué hace                                                                    |
| ----------------------------- | --------------------------------------------------------------------------- |
| `list_first(L)`               | El primer dato pasa a ser el actual y lo devuelve.                          |
| `list_next(L)`                | Avanza al siguiente del actual y lo devuelve. `NULL` si no hay más.         |
| `list_last(L)`                | El último dato pasa a ser el actual y lo devuelve.                          |
| `list_prev(L)`                | Retrocede al anterior del actual y lo devuelve. `NULL` si no hay.           |
| `list_current(L)`             | Devuelve el actual, sin moverse.                                            |
| `list_pushFront(L, dato)`     | Inserta al comienzo.                                                        |
| `list_pushBack(L, dato)`      | Inserta al final.                                                           |
| `list_pushCurrent(L, dato)`   | Inserta justo después del actual (al final si no hay actual).               |
| `list_popFront(L)`            | Saca el primero y lo devuelve.                                              |
| `list_popBack(L)`             | Saca el último y lo devuelve.                                               |
| `list_popCurrent(L)`          | Saca el actual y lo devuelve. El que lo seguía pasa a ser el actual.        |
| `list_size(L)`                | Cantidad de datos.                                                          |
| `list_clean(L)`               | Saca todos los datos.                                                       |
| `list_destroy(L)`             | Libera la lista.                                                            |

Ninguna operación libera tus datos: las que sacan algo te devuelven el puntero para que decidas qué hacer con él.

## Recorrer

El recorrido típico parte con `list_first` y avanza con `list_next` hasta recibir `NULL`:

```c
for (int *x = list_first(L); x != NULL; x = list_next(L)) {
    printf("%d\n", *x);
}
```

Con `list_last` y `list_prev` se recorre de atrás para adelante.

## Insertar en medio

`list_pushCurrent` inserta después del actual. Para dejar el 25 entre el 20 y el 30, primero hay que llevar el actual hasta el 20:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

void mostrar(List *L) {
    for (int *x = list_first(L); x != NULL; x = list_next(L)) {
        printf("%d ", *x);
    }
    printf("\n");
}

int main(void) {
    List *L = list_create();
    list_pushBack(L, nuevoEntero(10));
    list_pushBack(L, nuevoEntero(20));
    list_pushBack(L, nuevoEntero(30));

    int *x = list_first(L);
    while (x != NULL && *x != 20) {
        x = list_next(L);
    }
    list_pushCurrent(L, nuevoEntero(25));
    mostrar(L);

    while ((x = list_popFront(L)) != NULL) {
        free(x);
    }
    list_destroy(L);
    return 0;
}
```

```output
10 20 25 30
```

```text
antes:    10 -> [20] -> 30          [ ] marca el actual
después:  10 -> [20] -> 25 -> 30
```

El actual no se mueve: sigue en el 20.

```pip
idea: Hay un solo actual, y casi todas las operaciones lo mueven o dependen de él. Antes de llamar a una, piensa dónde está.
question: La lista es 1 -> [2] -> 3, con el 2 como actual, y llamas a list_first(L). ¿Cuál es el actual ahora?
options:
  - El 1
  - El 2
  - Ninguno
answer: 0
explain: list_first lo mueve al comienzo, aunque solo quisieras mirar el primero.
```

## Eliminar mientras recorres

`list_popCurrent` saca el actual y deja como actual al que venía después. Por eso, después de sacar uno **no hay que avanzar**: el siguiente ya es el actual. Este programa saca los negativos:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    int datos[] = {4, -1, -7, 9, -2};
    List *L = list_create();
    for (int i = 0; i < 5; i++) {
        list_pushBack(L, nuevoEntero(datos[i]));
    }

    int *x = list_first(L);
    while (x != NULL) {
        if (*x < 0) {
            free(list_popCurrent(L));
            x = list_current(L);
        } else {
            x = list_next(L);
        }
    }

    for (x = list_first(L); x != NULL; x = list_next(L)) {
        printf("%d ", *x);
    }
    printf("\nQuedan %d\n", list_size(L));

    while ((x = list_popFront(L)) != NULL) {
        free(x);
    }
    list_destroy(L);
    return 0;
}
```

```output
4 9
Quedan 2
```

Si después de `list_popCurrent` llamaras a `list_next`, te saltarías el dato que quedó como actual. Con `-1` y `-7` seguidos, el `-7` no se revisaría.

> [!WARNING]
> Una lista tiene un solo actual. Si dentro de un recorrido llamas a una función que recorre **la misma lista**, el recorrido de afuera pierde su lugar. Recorrer otra lista adentro sí se puede.

```quiz
question: "La lista es 5 -> [8] -> 3, con el 8 como actual. ¿Qué queda después de list_popCurrent(L)?"
options:
  - "5 -> [3], con el 3 como actual"
  - "[5] -> 3, con el 5 como actual"
  - "5 -> 3, sin actual"
answer: 0
explain: "list_popCurrent saca el actual y el que venía después pasa a ser el actual."
```

```quiz
question: "¿Dónde inserta list_pushCurrent si la lista es 1 -> [2] -> 3?"
options:
  - "Antes del 2"
  - "Entre el 2 y el 3"
  - "Al final"
answer: 1
explain: "Inserta justo después del actual, que es el 2."
```
