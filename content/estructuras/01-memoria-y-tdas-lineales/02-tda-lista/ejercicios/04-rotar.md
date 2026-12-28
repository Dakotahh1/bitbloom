---
title: Rotar la lista
difficulty: facil
minutes: 8
tags:
  - list.h
summary: Rota una lista k posiciones pasando el primero al final.
hints:
  - Rotar una vez es sacar el primero con list_popFront y volver a ponerlo con list_pushBack.
  - text: Rotar n veces deja la lista igual, así que basta con rotar k % n veces.
    after: 2
tests:
  - in: |-
      5 2
      1 2 3 4 5
    out: |
      3 4 5 1 2
  - in: |-
      3 0
      7 8 9
    out: |
      7 8 9
  - in: |-
      4 9
      10 20 30 40
    hidden: true
    out: |
      20 30 40 10
  - in: |-
      1 1000000
      5
    hidden: true
    out: |
      5
---

Lee `n` y `k`, y después `n` enteros (con `n` al menos 1). Guárdalos en una lista y rótala `k` veces hacia la izquierda: en cada rotación, el primero pasa al final. `k` puede ser muy grande, hasta un millón.

Con la entrada:

```
5 2
1 2 3 4 5
```

La salida es:

```output
3 4 5 1 2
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
    int n, k;
    scanf("%d %d", &n, &k);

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
    int n, k;
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        list_pushBack(L, nuevoEntero(x));
    }

    for (int i = 0; i < k % n; i++) {
        list_pushBack(L, list_popFront(L));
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
`list_popFront` devuelve el puntero que saca, y se le puede pasar directo a `list_pushBack`: el dato no se copia ni se libera, solo cambia de lugar.

Con `k % n` el programa nunca rota más de `n - 1` veces. Rotar un millón de veces una lista de un elemento funcionaría igual, pero haría un millón de operaciones para dejarla como estaba.

<!-- pasos -->
1. Lee los dos números y guarda los datos en la lista.
2. Rotar una vez es sacar el primero y agregarlo al final.
3. Después de tantas rotaciones como datos hay, la lista queda como al comienzo. Haz solo las que sobran.
4. Muestra la lista con un espacio entre los números.

<!-- ojo -->
Al rotar no hace falta pedir memoria: el dato que sacas es el mismo que agregas.

<!-- pregunta -->
```quiz
question: La lista es 1 2 3 y hay que rotarla 4 veces. ¿Cómo queda?
options:
  - "1 2 3"
  - "2 3 1"
  - "3 1 2"
answer: 1
explain: Con 3 rotaciones vuelve a estar igual, y falta una más.
```
