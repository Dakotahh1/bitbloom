---
title: El del medio
difficulty: media
minutes: 15
tags:
  - stack.h
summary: Saca el elemento del medio de una pila usando solo sus operaciones y una pila auxiliar.
tests:
  - in: |-
      5
      1 2 3 4 5
    out: |
      Sale 3
      Pila: 5 4 2 1
  - in: |-
      4
      10 20 30 40
    out: |
      Sale 20
      Pila: 40 30 10
  - in: |-
      1
      7
    hidden: true
    out: |
      Sale 7
      Pila: vacia
  - in: |-
      2
      8 9
    hidden: true
    out: |
      Sale 8
      Pila: 9
  - in: |-
      7
      -3 6 -9 12 -15 18 -21
    hidden: true
    out: |
      Sale 12
      Pila: -21 18 -15 -9 6 -3
---

`main` lee `n` y `n` enteros, y los apila en orden: el último queda en el tope. Completa `sacarMedio`, que saca de la pila el elemento del medio y lo devuelve, dejando los demás en su orden.

Numerando desde el tope con 0, el del medio es el de la posición `n / 2`, con división entera. Usa solo las operaciones de la pila y una pila auxiliar.

Con la entrada:

```
5
1 2 3 4 5
```

La salida es:

```output
Sale 3
Pila: 5 4 2 1
```

La pila se muestra desde el tope hacia el fondo.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "stack.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int *sacarMedio(Stack *S) {
    return NULL;
}

int main(void) {
    int n;
    scanf("%d", &n);
    Stack *S = stack_create();
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        stack_push(S, nuevoEntero(x));
    }

    int *medio = sacarMedio(S);
    if (medio != NULL) {
        printf("Sale %d\n", *medio);
        free(medio);
    }

    printf("Pila:");
    if (stack_size(S) == 0) {
        printf(" vacia");
    }
    while (stack_size(S) > 0) {
        int *x = stack_pop(S);
        printf(" %d", *x);
        free(x);
    }
    printf("\n");
    stack_destroy(S);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "stack.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int *sacarMedio(Stack *S) {
    int n = stack_size(S);
    Stack *aux = stack_create();
    for (int i = 0; i < n / 2; i++) {
        stack_push(aux, stack_pop(S));
    }
    int *medio = stack_pop(S);
    while (stack_size(aux) > 0) {
        stack_push(S, stack_pop(aux));
    }
    stack_destroy(aux);
    return medio;
}

int main(void) {
    int n;
    scanf("%d", &n);
    Stack *S = stack_create();
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        stack_push(S, nuevoEntero(x));
    }

    int *medio = sacarMedio(S);
    if (medio != NULL) {
        printf("Sale %d\n", *medio);
        free(medio);
    }

    printf("Pila:");
    if (stack_size(S) == 0) {
        printf(" vacia");
    }
    while (stack_size(S) > 0) {
        int *x = stack_pop(S);
        printf(" %d", *x);
        free(x);
    }
    printf("\n");
    stack_destroy(S);
    return 0;
}
```

<!-- explicacion -->
Los `n / 2` elementos que están sobre el del medio pasan a la pila auxiliar, el del medio queda en el tope y sale, y los de la auxiliar vuelven. Como la auxiliar invierte el orden dos veces, al volver quedan exactamente como estaban.

Guardar `n` antes del ciclo es importante: `stack_size(S)` cambia en cada vuelta. El costo es O(n), porque cada elemento se mueve a lo más dos veces.
