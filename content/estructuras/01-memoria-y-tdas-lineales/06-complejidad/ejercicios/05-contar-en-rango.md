---
title: Cuántos caen en el rango
difficulty: media
minutes: 18
tags:
  - complejidad
  - búsqueda binaria
summary: Cuenta cuántos datos de un arreglo ordenado caen en cada rango usando dos búsquedas binarias.
hints:
  - posicion es la de la lección de arreglos ordenados. Devuelve la primera posición con un valor mayor o igual a x.
  - text: Los datos menores que lo quedan antes de posicion(lo). Los datos que no pasan de hi quedan antes de posicion(hi + 1).
    after: 2
  - text: La cantidad en [lo, hi] es posicion(hi + 1) - posicion(lo). Son dos búsquedas O(log n) por consulta.
    after: 3
tests:
  - in: 8 3 5
    out: |
      Datos: 35604 160663 447402 553626 634626 717911 775864 998016
      Rango 1: [396048, 727288] -> 4
      Rango 2: [418165, 740715] -> 4
      Rango 3: [832173, 833705] -> 0
      Total: 8
  - in: 1 4 2
    out: |
      Datos: 621261
      Rango 1: [9953, 841227] -> 1
      Rango 2: [2919, 694618] -> 1
      Rango 3: [673865, 936524] -> 0
      Total: 2
  - in: 200000 200000 12
    hidden: true
    out: |
      Rango 1: [173209, 246242] -> 14742
      Rango 2: [4915, 671468] -> 135257
      Rango 3: [13149, 772874] -> 154161
      Total: 13386478586
  - in: 200000 200000 99
    hidden: true
    out: |
      Rango 1: [113192, 426885] -> 63736
      Rango 2: [332870, 484555] -> 30931
      Rango 3: [629542, 864742] -> 46202
      Total: 13336468194
---

La entrada trae `n`, `q` y una semilla. La plantilla genera `n` datos entre 0 y 999 999, los ordena, y después genera `q` rangos `[lo, hi]`. Completa `posicion` y `contarEnRango`, que cuenta cuántos datos están entre `lo` y `hi`, ambos incluidos.

La plantilla muestra los datos si son pocos, las tres primeras respuestas y el total. Con la entrada `8 3 5`:

```output
Datos: 35604 160663 447402 553626 634626 717911 775864 998016
Rango 1: [396048, 727288] -> 4
Rango 2: [418165, 740715] -> 4
Rango 3: [832173, 833705] -> 0
Total: 8
```

Con 200 000 datos y 200 000 rangos, recorrer el arreglo en cada consulta es demasiado. Aprovecha que está ordenado.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int comparar(const void *x, const void *y) {
    int a = *(const int *) x, b = *(const int *) y;
    return (a > b) - (a < b);
}

int posicion(int *a, int n, int x) {
    return 0;
}

int contarEnRango(int *a, int n, int lo, int hi) {
    return 0;
}

int main(void) {
    int n, q;
    scanf("%d %d %u", &n, &q, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 1000000;
    }
    qsort(a, n, sizeof(int), comparar);
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    long long total = 0;
    for (int k = 0; k < q; k++) {
        int x = siguiente() % 1000000, y = siguiente() % 1000000;
        int lo = x < y ? x : y;
        int hi = x < y ? y : x;
        int cuantos = contarEnRango(a, n, lo, hi);
        total += cuantos;
        if (k < 3) {
            printf("Rango %d: [%d, %d] -> %d\n", k + 1, lo, hi, cuantos);
        }
    }
    printf("Total: %lld\n", total);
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

int comparar(const void *x, const void *y) {
    int a = *(const int *) x, b = *(const int *) y;
    return (a > b) - (a < b);
}

int posicion(int *a, int n, int x) {
    int izq = 0, der = n;
    while (izq < der) {
        int medio = izq + (der - izq) / 2;
        if (a[medio] < x) {
            izq = medio + 1;
        } else {
            der = medio;
        }
    }
    return izq;
}

int contarEnRango(int *a, int n, int lo, int hi) {
    return posicion(a, n, hi + 1) - posicion(a, n, lo);
}

int main(void) {
    int n, q;
    scanf("%d %d %u", &n, &q, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 1000000;
    }
    qsort(a, n, sizeof(int), comparar);
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    long long total = 0;
    for (int k = 0; k < q; k++) {
        int x = siguiente() % 1000000, y = siguiente() % 1000000;
        int lo = x < y ? x : y;
        int hi = x < y ? y : x;
        int cuantos = contarEnRango(a, n, lo, hi);
        total += cuantos;
        if (k < 3) {
            printf("Rango %d: [%d, %d] -> %d\n", k + 1, lo, hi, cuantos);
        }
    }
    printf("Total: %lld\n", total);
    free(a);
    return 0;
}
```

<!-- explicacion -->
En un arreglo ordenado, los datos que caen en `[lo, hi]` están todos juntos. Basta con saber dónde empieza ese tramo, `posicion(lo)`, y dónde empieza lo que viene después, `posicion(hi + 1)`. La resta es la cantidad, aunque haya datos repetidos y aunque `lo` o `hi` no estén en el arreglo.

Cada consulta cuesta dos búsquedas de unas 18 comparaciones con 200 000 datos. Recorrer el arreglo serían 200 000 comparaciones por consulta, unas 10 000 veces más.

<!-- pasos -->
1. Escribe la búsqueda de la primera posición con un valor mayor o igual a otro, partiendo el tramo por la mitad.
2. Esa posición también dice cuántos datos son menores que ese valor.
3. Úsala para saber cuántos quedan antes del rango.
4. Úsala otra vez para saber cuántos hay hasta el final del rango, y resta.

<!-- ojo -->
Con muchos datos, recorrer el tramo para contar es tan lento como recorrerlo todo.

<!-- pregunta -->
```quiz
question: Los datos son 2, 5, 5 y 8. ¿Cuántos caen en el rango [5, 8]?
options:
  - "1"
  - "2"
  - "3"
answer: 2
explain: "Los dos 5 y el 8: las puntas también cuentan."
```
