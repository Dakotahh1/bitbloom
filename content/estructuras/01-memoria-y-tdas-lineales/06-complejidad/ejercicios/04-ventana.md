---
title: La mejor racha
difficulty: media
minutes: 15
tags:
  - complejidad
  - ventana deslizante
summary: Encuentra los k datos seguidos con la mayor suma, moviendo una ventana en vez de volver a sumar.
hints:
  - Suma los primeros k datos. Esa es la primera ventana.
  - text: Para pasar a la ventana siguiente, suma el dato que entra por la derecha y resta el que sale por la izquierda. Cada paso cuesta O(1).
    after: 2
  - text: Guarda la mejor suma y su posición de inicio. Cámbialas solo si la nueva suma es estrictamente mayor, así queda la primera.
    after: 3
tests:
  - in: 8 3 11
    out: |
      Datos: 359 610 589 -793 -284 324 702 684
      Mejor suma: 1710
      Desde la posicion: 5
  - in: 5 5 2
    out: |
      Datos: -47 -692 -549 -226 422
      Mejor suma: -1092
      Desde la posicion: 0
  - in: 5 1 3
    hidden: true
    out: |
      Datos: 405 -288 -793 378 121
      Mejor suma: 405
      Desde la posicion: 0
  - in: 200000 100000 77
    hidden: true
    out: |
      Mejor suma: -52344
      Desde la posicion: 98030
  - in: 200000 199999 4
    hidden: true
    out: |
      Mejor suma: 482356
      Desde la posicion: 0
---

Un sensor registra `n` mediciones entre -1000 y 1000. La entrada trae `n`, `k` y una semilla, y la plantilla genera las mediciones. Completa `mejorRacha`, que busca los `k` datos seguidos con la mayor suma: devuelve esa suma y deja en `*desde` la posición donde empiezan. Si hay empate, vale la primera.

Con la entrada `8 3 11`:

```output
Datos: 359 610 589 -793 -284 324 702 684
Mejor suma: 1710
Desde la posicion: 5
```

En las pruebas grandes, `n` es 200 000 y `k` puede ser la mitad o más. Volver a sumar los `k` datos de cada ventana sería O(n·k).

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

long long mejorRacha(int *a, int n, int k, int *desde) {
    *desde = 0;
    return 0;
}

int main(void) {
    int n, k;
    scanf("%d %d %u", &n, &k, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 2001 - 1000;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }
    int desde;
    long long mejor = mejorRacha(a, n, k, &desde);
    printf("Mejor suma: %lld\n", mejor);
    printf("Desde la posicion: %d\n", desde);
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

long long mejorRacha(int *a, int n, int k, int *desde) {
    long long suma = 0;
    for (int i = 0; i < k; i++) {
        suma += a[i];
    }
    long long mejor = suma;
    *desde = 0;
    for (int i = k; i < n; i++) {
        suma += a[i] - a[i - k];
        if (suma > mejor) {
            mejor = suma;
            *desde = i - k + 1;
        }
    }
    return mejor;
}

int main(void) {
    int n, k;
    scanf("%d %d %u", &n, &k, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 2001 - 1000;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }
    int desde;
    long long mejor = mejorRacha(a, n, k, &desde);
    printf("Mejor suma: %lld\n", mejor);
    printf("Desde la posicion: %d\n", desde);
    free(a);
    return 0;
}
```

<!-- explicacion -->
Dos ventanas vecinas comparten `k - 1` datos. En vez de sumarlos otra vez, la ventana se desliza: entra `a[i]` y sale `a[i - k]`. Así cada dato se suma una vez y se resta una vez, y el total es O(n) sin importar el tamaño de `k`.

Es la misma idea de los acumulados, sin el arreglo extra: la suma de la ventana nueva se obtiene de la anterior con una cuenta de tiempo constante.

<!-- pasos -->
1. Suma los primeros datos, tantos como tiene la racha. Esa es la primera candidata.
2. Para pasar a la siguiente no sumes todo de nuevo: entra un dato y sale otro.
3. Si la suma nueva es mayor que la mejor, guárdala junto con la posición donde empieza.
4. Sigue hasta llegar al final del arreglo.

<!-- ojo -->
Con empate vale la primera: cambia la mejor solo si la nueva es estrictamente mayor.

<!-- pregunta -->
```quiz
question: Los datos son 3, -1, 4 y 2, y k es 2. ¿En qué posición empieza la mejor racha?
options:
  - "0"
  - "1"
  - "2"
answer: 2
explain: Es la del 4 y el 2, y el 4 está en la posición 2.
```
