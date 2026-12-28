---
title: Mezclar dos listas ordenadas
difficulty: media
minutes: 15
tags:
  - list.h
summary: Une dos listas ordenadas en una tercera, también ordenada, sin volver a ordenar.
hints:
  - Mientras las dos tengan datos, compara sus primeros con list_first y mueve el menor a la lista nueva con list_popFront y list_pushBack.
  - text: Cuando una se vacía, lo que queda en la otra ya está ordenado y va al final tal cual.
    after: 2
tests:
  - in: |-
      3
      1 4 9
      4
      2 3 10 11
    out: |
      1 2 3 4 9 10 11
  - in: |-
      0
      2
      5 6
    out: |
      5 6
  - in: |-
      3
      5 5 5
      2
      5 5
    hidden: true
    out: |
      5 5 5 5 5
  - in: |-
      4
      -9 -3 0 8
      1
      -5
    hidden: true
    out: |
      -9 -5 -3 0 8
---

Lee dos listas ordenadas de menor a mayor: para cada una, la cantidad y después los números. Completa `mezclar`, que pasa todos los datos a una lista nueva, también ordenada, **sin ordenarla al final**: en cada paso basta con comparar los primeros de cada lista.

Al terminar, las dos listas originales quedan vacías.

Con la entrada:

```
3
1 4 9
4
2 3 10 11
```

La salida es:

```output
1 2 3 4 9 10 11
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

List *leerLista(void) {
    List *L = list_create();
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int *x = malloc(sizeof(int));
        scanf("%d", x);
        list_pushBack(L, x);
    }
    return L;
}

List *mezclar(List *a, List *b) {
    List *resultado = list_create();
    return resultado;
}

int main(void) {
    List *a = leerLista();
    List *b = leerLista();
    List *m = mezclar(a, b);

    int primero = 1;
    for (int *x = list_first(m); x != NULL; x = list_next(m)) {
        printf(primero ? "%d" : " %d", *x);
        primero = 0;
    }
    printf("\n");

    int *x;
    while ((x = list_popFront(m)) != NULL) {
        free(x);
    }
    list_destroy(a);
    list_destroy(b);
    list_destroy(m);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

List *leerLista(void) {
    List *L = list_create();
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int *x = malloc(sizeof(int));
        scanf("%d", x);
        list_pushBack(L, x);
    }
    return L;
}

List *mezclar(List *a, List *b) {
    List *resultado = list_create();
    while (list_size(a) > 0 && list_size(b) > 0) {
        int *x = list_first(a);
        int *y = list_first(b);
        if (*x <= *y) {
            list_pushBack(resultado, list_popFront(a));
        } else {
            list_pushBack(resultado, list_popFront(b));
        }
    }
    while (list_size(a) > 0) {
        list_pushBack(resultado, list_popFront(a));
    }
    while (list_size(b) > 0) {
        list_pushBack(resultado, list_popFront(b));
    }
    return resultado;
}

int main(void) {
    List *a = leerLista();
    List *b = leerLista();
    List *m = mezclar(a, b);

    int primero = 1;
    for (int *x = list_first(m); x != NULL; x = list_next(m)) {
        printf(primero ? "%d" : " %d", *x);
        primero = 0;
    }
    printf("\n");

    int *x;
    while ((x = list_popFront(m)) != NULL) {
        free(x);
    }
    list_destroy(a);
    list_destroy(b);
    list_destroy(m);
    return 0;
}
```

<!-- explicacion -->
El menor de todos tiene que ser el primero de `a` o el primero de `b`, porque cada lista ya está ordenada. Después de moverlo, la misma pregunta vale para lo que queda. Así cada dato se mira una vez y la mezcla hace tantos pasos como datos hay en total.

Los punteros se mueven de una lista a otra con `list_popFront` y `list_pushBack`, sin crear ni liberar enteros. Es el paso central de un algoritmo de ordenamiento rápido, mergesort.

<!-- pasos -->
1. Mientras las dos listas tengan datos, compara sus primeros.
2. Saca el menor de los dos y agrégalo al final de la lista nueva.
3. Cuando una se vacía, pasa todo lo que le queda a la otra, en el mismo orden.

<!-- ojo -->
Se miran los dos primeros, pero se saca solo uno.

<!-- pregunta -->
```quiz
question: Las listas son «4 7» y «5 6», y ya pasaste el 4. ¿Cuál sigue?
options:
  - "5"
  - "6"
  - "7"
answer: 0
explain: Ahora los primeros son el 7 y el 5, y va el menor.
```
