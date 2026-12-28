---
title: Puntaje de corte en vivo
difficulty: media
minutes: 25
tags:
  - heap.h
  - k mayores
summary: Mantén los k mejores puntajes con un montículo de mínimos y publica el puntaje de corte tras cada llegada.
hints:
  - Guarda los k mejores en un heap.h con prioridad -puntaje, así el menor de ellos queda arriba. Si después de agregar uno quedan k + 1, saca el de arriba.
  - text: Cuando la cola tiene exactamente k puntajes, el corte es el de arriba. Con menos, todavía no hay corte.
    after: 2
  - text: Para contar los cambios, compara el corte nuevo con el anterior después de cada llegada. Usa -1 para representar que no hay corte.
    after: 3
tests:
  - in: 8 3 3
    out: |
      Llega 31867: sin corte
      Llega 19621: sin corte
      Llega 53533: corte 19621
      Llega 16633: corte 19621
      Llega 67951: corte 31867
      Llega 43812: corte 43812
      Llega 68380: corte 53533
      Llega 79116: corte 67951
      Corte final: 67951
      Cambios de corte: 5
  - in: 3 5 2
    out: |
      Llega 21261: sin corte
      Llega 41227: sin corte
      Llega 9953: sin corte
      Corte final: sin corte
      Cambios de corte: 0
  - in: 10 1 8
    out: |
      Llega 30467: corte 30467
      Llega 66025: corte 66025
      Llega 3085: corte 66025
      Llega 26708: corte 66025
      Llega 93112: corte 93112
      Llega 57468: corte 93112
      Llega 95387: corte 95387
      Llega 84008: corte 95387
      Llega 91237: corte 95387
      Llega 75499: corte 95387
      Corte final: 95387
      Cambios de corte: 4
  - in: 200000 100 6
    hidden: true
    out: |
      Corte final: 99955
      Cambios de corte: 665
  - in: 200000 5000 13
    hidden: true
    out: |
      Corte final: 97509
      Cambios de corte: 14828
---

En una competencia en línea, los `k` mejores puntajes pasan a la final, y la página publica en vivo el **puntaje de corte**: el menor de los `k` mejores, que es lo mínimo que hay que superar para entrar. Mientras haya menos de `k` puntajes, no hay corte.

La entrada trae `n`, `k` y una semilla, y la plantilla genera `n` puntajes entre 0 y 99 999. Después de cada llegada, calcula el corte. Con hasta 10 puntajes se muestra el corte tras cada uno. Al final se muestran el corte y cuántas veces cambió, contando la primera vez que aparece.

Con la entrada `8 3 3`:

```output
Llega 31867: sin corte
Llega 19621: sin corte
Llega 53533: corte 19621
Llega 16633: corte 19621
Llega 67951: corte 31867
Llega 43812: corte 43812
Llega 68380: corte 53533
Llega 79116: corte 67951
Corte final: 67951
Cambios de corte: 5
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "heap.h"

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n, k;
    scanf("%d %d %u", &n, &k, &semilla);
    int *puntajes = malloc(n * sizeof(int));
    int corte = -1;
    int cambios = 0;
    for (int i = 0; i < n; i++) {
        puntajes[i] = siguiente() % 100000;
        /* actualiza corte y cambios */

        if (n <= 10) {
            if (corte == -1) {
                printf("Llega %d: sin corte\n", puntajes[i]);
            } else {
                printf("Llega %d: corte %d\n", puntajes[i], corte);
            }
        }
    }
    if (corte == -1) {
        printf("Corte final: sin corte\n");
    } else {
        printf("Corte final: %d\n", corte);
    }
    printf("Cambios de corte: %d\n", cambios);
    free(puntajes);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "heap.h"

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n, k;
    scanf("%d %d %u", &n, &k, &semilla);
    int *puntajes = malloc(n * sizeof(int));
    Heap *mejores = heap_create();   /* los k mejores, con el menor arriba */
    int corte = -1;
    int cambios = 0;
    for (int i = 0; i < n; i++) {
        puntajes[i] = siguiente() % 100000;
        heap_push(mejores, &puntajes[i], -puntajes[i]);
        if (heap_size(mejores) > k) {
            heap_pop(mejores);
        }
        int nuevoCorte = -1;
        if (heap_size(mejores) == k) {
            nuevoCorte = *(int *) heap_top(mejores);
        }
        if (nuevoCorte != corte) {
            cambios++;
            corte = nuevoCorte;
        }
        if (n <= 10) {
            if (corte == -1) {
                printf("Llega %d: sin corte\n", puntajes[i]);
            } else {
                printf("Llega %d: corte %d\n", puntajes[i], corte);
            }
        }
    }
    if (corte == -1) {
        printf("Corte final: sin corte\n");
    } else {
        printf("Corte final: %d\n", corte);
    }
    printf("Cambios de corte: %d\n", cambios);
    heap_destroy(mejores);
    free(puntajes);
    return 0;
}
```

<!-- explicacion -->
Un montículo de mínimos con los `k` mejores tiene arriba justo el corte. Cada puntaje nuevo entra y, si sobran, sale el menor de todos, que ya no está entre los mejores. Cada llegada cuesta O(log k), y ver el corte, O(1).

Ordenar todos los puntajes después de cada llegada costaría O(n log n) por puntaje. Con 200 000 puntajes, eso es imposible de esperar.

<!-- pasos -->
1. Guarda solo los k mejores puntajes, en una cola con prioridad donde el menor quede arriba.
2. Cada puntaje nuevo entra. Si con él hay más de k, sale el menor.
3. Si ya hay k, el corte es el que está arriba. Si todavía no, no hay corte.
4. Si el corte es distinto del anterior, cuenta un cambio.

<!-- ojo -->
La primera vez que aparece un corte también cuenta como un cambio.

<!-- pregunta -->
```quiz
question: k es 2 y llegan 50, 80 y 60. ¿Cuál es el corte al final?
options:
  - "50"
  - "60"
  - "80"
answer: 1
explain: Los dos mejores son 80 y 60, y el corte es el menor de ellos.
```
