---
title: La cocina
difficulty: media
minutes: 25
tags:
  - heap.h
  - simulación
tests:
  - in: |-
      6
      sopa 0 10
      pizza 2 15
      ensalada 4 5
      jugo 4 2
      pasta 30 12
      postre 31 3
    out: |
      sopa: empieza en 0, termina en 10 (espera: 0)
      jugo: empieza en 10, termina en 12 (espera: 6)
      ensalada: empieza en 12, termina en 17 (espera: 8)
      pizza: empieza en 17, termina en 32 (espera: 15)
      postre: empieza en 32, termina en 35 (espera: 1)
      pasta: empieza en 35, termina en 47 (espera: 5)
      Espera promedio: 5.83
  - in: |-
      1
      cafe 5 3
    out: |
      cafe: empieza en 5, termina en 8 (espera: 0)
      Espera promedio: 0.00
  - in: |-
      6
      a 0 4
      b 1 4
      c 1 4
      d 2 1
      e 20 2
      f 20 2
    hidden: true
    out: |
      a: empieza en 0, termina en 4 (espera: 0)
      d: empieza en 4, termina en 5 (espera: 2)
      b: empieza en 5, termina en 9 (espera: 4)
      c: empieza en 9, termina en 13 (espera: 8)
      e: empieza en 20, termina en 22 (espera: 0)
      f: empieza en 22, termina en 24 (espera: 2)
      Espera promedio: 2.67
  - in: |-
      18
      sopa 1 3
      pollo 1 6
      jugo 2 5
      pan 2 7
      arroz 5 2
      postre 5 12
      te 8 5
      pasta 9 7
      empanada 14 10
      tortilla 17 6
      ensalada 22 11
      omelette 25 11
      pizza 27 2
      queque 39 1
      cafe 51 3
      lentejas 54 9
      pescado 54 10
      flan 59 5
    hidden: true
    out: |
      sopa: empieza en 1, termina en 4 (espera: 0)
      jugo: empieza en 4, termina en 9 (espera: 2)
      arroz: empieza en 9, termina en 11 (espera: 4)
      te: empieza en 11, termina en 16 (espera: 3)
      pollo: empieza en 16, termina en 22 (espera: 15)
      tortilla: empieza en 22, termina en 28 (espera: 5)
      pizza: empieza en 28, termina en 30 (espera: 1)
      pan: empieza en 30, termina en 37 (espera: 28)
      pasta: empieza en 37, termina en 44 (espera: 28)
      queque: empieza en 44, termina en 45 (espera: 5)
      empanada: empieza en 45, termina en 55 (espera: 31)
      cafe: empieza en 55, termina en 58 (espera: 4)
      lentejas: empieza en 58, termina en 67 (espera: 4)
      flan: empieza en 67, termina en 72 (espera: 8)
      pescado: empieza en 72, termina en 82 (espera: 18)
      ensalada: empieza en 82, termina en 93 (espera: 60)
      omelette: empieza en 93, termina en 104 (espera: 68)
      postre: empieza en 104, termina en 116 (espera: 99)
      Espera promedio: 21.28
---

Una cocinera prepara los pedidos de a uno. Cada vez que queda libre, toma el pedido más corto entre los que están esperando, y si hay empate, el que llegó antes. Si no hay pedidos esperando, espera a que llegue el siguiente. Un pedido que llega justo cuando ella queda libre ya cuenta como esperando.

La entrada trae `n` y después `n` pedidos, cada uno con su nombre, el minuto en que llega y cuántos minutos toma, ordenados por llegada. Muestra, en el orden en que se preparan, cuándo empieza y termina cada pedido y cuánto esperó. Al final, muestra la espera promedio con dos decimales. Usa la cola con prioridad de `heap.h`.

Con la entrada:

```
6
sopa 0 10
pizza 2 15
ensalada 4 5
jugo 4 2
pasta 30 12
postre 31 3
```

La salida es:

```output
sopa: empieza en 0, termina en 10 (espera: 0)
jugo: empieza en 10, termina en 12 (espera: 6)
ensalada: empieza en 12, termina en 17 (espera: 8)
pizza: empieza en 17, termina en 32 (espera: 15)
postre: empieza en 32, termina en 35 (espera: 1)
pasta: empieza en 35, termina en 47 (espera: 5)
Espera promedio: 5.83
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "heap.h"

typedef struct {
    char nombre[21];
    int llegada;
    int duracion;
} Pedido;

int main(void) {
    int n;
    scanf("%d", &n);
    Pedido *pedidos = malloc(n * sizeof(Pedido));
    for (int i = 0; i < n; i++) {
        scanf("%20s %d %d", pedidos[i].nombre, &pedidos[i].llegada, &pedidos[i].duracion);
    }

    free(pedidos);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "heap.h"

typedef struct {
    char nombre[21];
    int llegada;
    int duracion;
} Pedido;

int main(void) {
    int n;
    scanf("%d", &n);
    Pedido *pedidos = malloc(n * sizeof(Pedido));
    for (int i = 0; i < n; i++) {
        scanf("%20s %d %d", pedidos[i].nombre, &pedidos[i].llegada, &pedidos[i].duracion);
    }

    Heap *espera = heap_create();   /* el más corto arriba */
    int reloj = 0;
    int siguiente = 0;
    long long esperaTotal = 0;
    while (siguiente < n || heap_size(espera) > 0) {
        if (heap_size(espera) == 0 && reloj < pedidos[siguiente].llegada) {
            reloj = pedidos[siguiente].llegada;
        }
        while (siguiente < n && pedidos[siguiente].llegada <= reloj) {
            heap_push(espera, &pedidos[siguiente], -pedidos[siguiente].duracion);
            siguiente++;
        }
        Pedido *p = heap_pop(espera);
        int espero = reloj - p->llegada;
        esperaTotal += espero;
        reloj += p->duracion;
        printf("%s: empieza en %d, termina en %d (espera: %d)\n", p->nombre, reloj - p->duracion, reloj, espero);
    }
    printf("Espera promedio: %.2f\n", (double) esperaTotal / n);
    heap_destroy(espera);
    free(pedidos);
    return 0;
}
```

<!-- explicacion -->
La cola con prioridad guarda los pedidos que ya llegaron, con el más corto arriba. Antes de elegir, se agregan todos los que llegaron hasta el minuto actual, y si la cola queda vacía, el reloj salta a la llegada del siguiente. Los empates se resuelven solos, porque los pedidos entran a la cola en orden de llegada y `heap.h` saca primero al que entró antes.

Ordenar todos los pedidos por duración no serviría: un pedido corto que llega tarde no puede adelantarse a uno que se empezó antes de que llegara. Cada pedido entra y sale de la cola una vez, así que la simulación cuesta O(n log n).
