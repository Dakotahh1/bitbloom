---
title: Dar vuelta los primeros k
difficulty: media
minutes: 15
tags:
  - stack.h
  - queue.h
summary: Invierte solo el comienzo de una cola usando una pila y las operaciones de la cola.
hints:
  - Saca los primeros k de la cola y apílalos. Al devolverlos a la cola quedan invertidos, pero al final.
  - text: Para que vuelvan adelante, haz pasar los n - k datos restantes del frente al final de la cola.
    after: 2
tests:
  - in: |-
      5 3
      1 2 3 4 5
    out: |
      3 2 1 4 5
  - in: |-
      4 0
      9 8 7 6
    out: |
      9 8 7 6
  - in: |-
      4 4
      1 2 3 4
    hidden: true
    out: |
      4 3 2 1
  - in: |-
      6 1
      10 20 30 40 50 60
    hidden: true
    out: |
      10 20 30 40 50 60
  - in: |-
      7 5
      -1 -2 -3 -4 -5 6 7
    hidden: true
    out: |
      -5 -4 -3 -2 -1 6 7
---

Lee `n` y `k`, con `0 <= k <= n`, y después `n` enteros que se guardan en una cola. Completa `invertirPrimeros`, que invierte el orden de los primeros `k` datos y deja los demás como estaban.

Usa solo las operaciones de la cola y una pila: la cola no se puede recorrer.

Con la entrada:

```
5 3
1 2 3 4 5
```

La salida es:

```output
3 2 1 4 5
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"
#include "stack.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

void invertirPrimeros(Queue *Q, int k) {
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    Queue *Q = queue_create();
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        queue_insert(Q, nuevoEntero(x));
    }

    invertirPrimeros(Q, k);

    for (int i = 0; i < n; i++) {
        int *x = queue_remove(Q);
        printf(i == 0 ? "%d" : " %d", *x);
        free(x);
    }
    printf("\n");
    queue_destroy(Q);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"
#include "stack.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

void invertirPrimeros(Queue *Q, int k) {
    int n = queue_size(Q);
    Stack *S = stack_create();
    for (int i = 0; i < k; i++) {
        stack_push(S, queue_remove(Q));
    }
    while (stack_size(S) > 0) {
        queue_insert(Q, stack_pop(S));
    }
    for (int i = 0; i < n - k; i++) {
        queue_insert(Q, queue_remove(Q));
    }
    stack_destroy(S);
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    Queue *Q = queue_create();
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        queue_insert(Q, nuevoEntero(x));
    }

    invertirPrimeros(Q, k);

    for (int i = 0; i < n; i++) {
        int *x = queue_remove(Q);
        printf(i == 0 ? "%d" : " %d", *x);
        free(x);
    }
    printf("\n");
    queue_destroy(Q);
    return 0;
}
```

<!-- explicacion -->
Con `1 2 3 4 5` y `k = 3`, la cola pasa por estos estados:

```text
apilar 3:        cola 4 5          pila 1 2 3 (tope 3)
desapilar:       cola 4 5 3 2 1
rotar n - k = 2: cola 3 2 1 4 5
```

Cada dato entra y sale a lo más dos veces, así que el trabajo crece en proporción a `n`. Los casos `k = 0` y `k = n` funcionan sin tratarlos aparte: con `k = 0` la cola da una vuelta completa y con `k = n` no rota nada.

<!-- pasos -->
1. Saca los que hay que invertir y apílalos.
2. Devuélvelos a la cola desde la pila: quedan al final, ya invertidos.
3. Los que no había que tocar quedaron adelante. Pásalos al final, en el mismo orden.

<!-- ojo -->
Anota cuántos datos tiene la cola antes de empezar a moverlos.

<!-- pregunta -->
```quiz
question: La cola es 1 2 3 4 5 y k es 3. Pasas los tres primeros a la pila y los devuelves a la cola. ¿Cómo queda?
options:
  - "3 2 1 4 5"
  - "4 5 3 2 1"
  - "1 2 3 4 5"
answer: 1
explain: Volvieron por el final. Todavía falta pasar el 4 y el 5 detrás de ellos.
```
