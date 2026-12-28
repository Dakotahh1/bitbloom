---
title: Ida y vuelta
difficulty: facil
minutes: 8
tags:
  - list.h
summary: Guarda números en una lista y recórrela de ida y de vuelta.
hints:
  - Cada número necesita su propia memoria. Usa nuevoEntero para crearlo y guarda el puntero con list_pushBack.
  - text: Para la vuelta, parte con list_last y avanza con list_prev hasta recibir NULL.
    after: 2
tests:
  - in: |-
      4
      3 1 4 1
    out: |
      Datos: 4
      Ida: 3 1 4 1
      Vuelta: 1 4 1 3
  - in: |-
      1
      42
    out: |
      Datos: 1
      Ida: 42
      Vuelta: 42
  - in: |-
      6
      -2 8 0 -5 7 13
    hidden: true
    out: |
      Datos: 6
      Ida: -2 8 0 -5 7 13
      Vuelta: 13 7 -5 0 8 -2
---

Lee `n` y después `n` enteros, y guárdalos en una lista con `list.h`. Muestra la cantidad de datos, la lista de ida (del primero al último) y de vuelta (del último al primero), con los números separados por un espacio.

Con la entrada:

```
4
3 1 4 1
```

La salida es:

```output
Datos: 4
Ida: 3 1 4 1
Vuelta: 1 4 1 3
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
    int n;
    scanf("%d", &n);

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
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        list_pushBack(L, nuevoEntero(x));
    }

    printf("Datos: %d\n", list_size(L));
    printf("Ida:");
    for (int *x = list_first(L); x != NULL; x = list_next(L)) {
        printf(" %d", *x);
    }
    printf("\nVuelta:");
    for (int *x = list_last(L); x != NULL; x = list_prev(L)) {
        printf(" %d", *x);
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
`nuevoEntero` le da a cada número su propia casilla en el heap. Si guardaras `&x`, todas las posiciones de la lista apuntarían a la misma variable.

El espacio se escribe antes de cada número (`" %d"`), así no sobra uno al final. La vuelta funciona porque la lista de Bitbloom es doblemente enlazada: cada nodo sabe cuál es su anterior, y `list_prev` no tiene que recorrer desde el principio.

<!-- pasos -->
1. Lee cuántos datos vienen.
2. Por cada uno, pide memoria para el número y agrégalo al final de la lista.
3. Muestra la cantidad.
4. Recorre desde el primero hacia adelante, y después, desde el último hacia atrás.
5. Libera los datos y, al final, la lista.

<!-- ojo -->
La lista guarda direcciones: si agregas siempre la misma variable, todos los datos serán iguales.

<!-- pregunta -->
```quiz
question: La entrada es «2 7 9». ¿Cuál es el primer dato de la lista?
options:
  - "2"
  - "7"
  - "9"
answer: 1
explain: El 2 dice cuántos datos vienen.
```
