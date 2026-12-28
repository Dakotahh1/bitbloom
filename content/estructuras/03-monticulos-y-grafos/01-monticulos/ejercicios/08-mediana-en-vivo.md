---
title: Mediana en vivo
difficulty: dificil
minutes: 35
tags:
  - heap.h
  - dos montículos
summary: Calcula la mediana después de cada dato con dos montículos que guardan la mitad baja y la mitad alta.
hints:
  - Usa dos colas de heap.h. menores guarda la mitad baja con el mayor arriba (prioridad x), y mayores guarda la mitad alta con el menor arriba (prioridad -x).
  - text: Cada dato nuevo va a menores si es menor o igual que el de arriba de menores, o si menores está vacía. Si no, va a mayores.
    after: 2
  - text: 'Después de agregar, equilibra: menores debe tener la misma cantidad que mayores o una más. Mueve el de arriba de la que sobra a la otra. La mediana queda arriba de menores.'
    after: 3
tests:
  - in: 8 4
    out: |
      Llega 257: mediana 257
      Llega 232: mediana 232
      Llega 330: mediana 257
      Llega 648: mediana 257
      Llega 983: mediana 330
      Llega 100: mediana 257
      Llega 111: mediana 257
      Llega 651: mediana 257
      Mediana final: 257
      Suma de medianas: 2104
  - in: 1 9
    out: |
      Llega 74: mediana 74
      Mediana final: 74
      Suma de medianas: 74
  - in: 2 3
    out: |
      Llega 867: mediana 867
      Llega 621: mediana 621
      Mediana final: 621
      Suma de medianas: 1488
  - in: 200000 12
    hidden: true
    out: |
      Mediana final: 499
      Suma de medianas: 100151385
  - in: 150001 40
    hidden: true
    out: |
      Mediana final: 499
      Suma de medianas: 74604671
---

La entrada trae `n` y una semilla, y la plantilla genera `n` datos entre 0 y 999. Después de cada dato, calcula la **mediana** de todos los que van: el dato del medio si se ordenaran. Si van en cantidad par, usa el menor de los dos del medio.

Con hasta 10 datos se muestra la mediana tras cada uno. Al final se muestran la última mediana y la suma de todas, en `long long`. Con 200 000 datos, ordenar después de cada uno es demasiado lento.

Con la entrada `8 4`:

```output
Llega 257: mediana 257
Llega 232: mediana 232
Llega 330: mediana 257
Llega 648: mediana 257
Llega 983: mediana 330
Llega 100: mediana 257
Llega 111: mediana 257
Llega 651: mediana 257
Mediana final: 257
Suma de medianas: 2104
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
    int n;
    scanf("%d %u", &n, &semilla);
    int *datos = malloc(n * sizeof(int));
    long long suma = 0;
    int mediana = 0;
    for (int i = 0; i < n; i++) {
        datos[i] = siguiente() % 1000;
        int x = datos[i];
        /* calcula la mediana de los datos que llevas */

        suma += mediana;
        if (n <= 10) {
            printf("Llega %d: mediana %d\n", x, mediana);
        }
    }
    printf("Mediana final: %d\n", mediana);
    printf("Suma de medianas: %lld\n", suma);
    free(datos);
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
    int n;
    scanf("%d %u", &n, &semilla);
    int *datos = malloc(n * sizeof(int));
    Heap *menores = heap_create();   /* mitad baja, con el mayor arriba */
    Heap *mayores = heap_create();   /* mitad alta, con el menor arriba */
    long long suma = 0;
    int mediana = 0;
    for (int i = 0; i < n; i++) {
        datos[i] = siguiente() % 1000;
        int x = datos[i];
        if (heap_size(menores) == 0 || x <= *(int *) heap_top(menores)) {
            heap_push(menores, &datos[i], x);
        } else {
            heap_push(mayores, &datos[i], -x);
        }
        if (heap_size(menores) > heap_size(mayores) + 1) {
            int *y = heap_pop(menores);
            heap_push(mayores, y, -*y);
        } else if (heap_size(mayores) > heap_size(menores)) {
            int *y = heap_pop(mayores);
            heap_push(menores, y, *y);
        }
        mediana = *(int *) heap_top(menores);
        suma += mediana;
        if (n <= 10) {
            printf("Llega %d: mediana %d\n", x, mediana);
        }
    }
    printf("Mediana final: %d\n", mediana);
    printf("Suma de medianas: %lld\n", suma);
    heap_destroy(menores);
    heap_destroy(mayores);
    free(datos);
    return 0;
}
```

<!-- explicacion -->
Los dos montículos parten los datos en dos mitades: todo lo de `menores` es menor o igual que todo lo de `mayores`. Con `menores` igual o un dato más grande que `mayores`, el mayor de la mitad baja es justo la mediana, y está arriba de su montículo.

Cada dato entra en una mitad y, si los tamaños se descuadran, un dato pasa de una mitad a la otra. Son unas pocas operaciones de O(log n), así que cada dato cuesta O(log n) y el total es O(n log n). Las colas guardan punteros a las casillas de `datos`, que viven hasta el final.

<!-- pasos -->
1. Separa los datos en dos mitades: los más chicos y los más grandes.
2. De los chicos interesa el mayor, y de los grandes, el menor. Usa una cola con prioridad para cada mitad.
3. Cada dato nuevo se compara con el mayor de los chicos, y entra en la mitad que le corresponde.
4. Si una mitad quedó demasiado grande, pasa su dato de arriba a la otra.
5. La mediana es el mayor de los chicos.

<!-- ojo -->
Con cantidad impar, el dato que sobra se queda en la mitad de los chicos.

<!-- pregunta -->
```quiz
question: Van los datos 8, 3, 10 y 5. ¿Cuál es la mediana?
options:
  - "8"
  - "5"
  - "6"
answer: 1
explain: Ordenados son 3, 5, 8 y 10. Con cantidad par se usa el menor de los dos del medio.
```
