---
title: Ordenar con burbuja
difficulty: media
minutes: 12
tags:
  - ordenamiento
  - burbuja
summary: Ordena una lista con el método de la burbuja y cuenta cuántos intercambios hizo.
hints:
  - Implementa burbuja como en la lección y suma 1 a un contador cada vez que intercambias dos vecinos.
  - text: La función puede devolver la cantidad de intercambios con return, porque el arreglo ya se modifica directamente.
    after: 2
tests:
  - in: |-
      6
      29 10 14 37 13 5
    out: |
      5 10 13 14 29 37
      Intercambios: 10
  - in: |-
      4
      1 2 3 4
    out: |
      1 2 3 4
      Intercambios: 0
  - in: |-
      5
      5 4 3 2 1
    hidden: true
    out: |
      1 2 3 4 5
      Intercambios: 10
  - in: |-
      7
      3 -1 3 0 -5 8 2
    hidden: true
    out: |
      -5 -1 0 2 3 3 8
      Intercambios: 10
---

Lee `n` (entre 1 y 100) y después `n` enteros. Ordénalos de menor a mayor usando el método de la burbuja. Muestra la lista ordenada y cuántos intercambios de vecinos fueron necesarios.

Con la entrada:

```
6
29 10 14 37 13 5
```

La salida es:

```output
5 10 13 14 29 37
Intercambios: 10
```

<!-- plantilla -->
```c
#include <stdio.h>

int burbuja(int v[], int n) {

}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int burbuja(int v[], int n) {
    int intercambios = 0;
    for (int pasada = 0; pasada < n - 1; pasada++) {
        for (int i = 0; i < n - 1 - pasada; i++) {
            if (v[i] > v[i + 1]) {
                int aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
                intercambios++;
            }
        }
    }
    return intercambios;
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    int intercambios = burbuja(v, n);
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", v[i]);
    }
    printf("\nIntercambios: %d\n", intercambios);
    return 0;
}
```

<!-- explicacion -->
Cada intercambio de vecinos corrige exactamente un par de elementos que estaban en el orden equivocado. Por eso, si los datos ya vienen ordenados, la cantidad es 0, y si vienen al revés, es la máxima posible: n × (n - 1) / 2.

<!-- pasos -->
1. Compara cada elemento con su vecino de la derecha, de principio a fin.
2. Si están en el orden equivocado, intercámbialos y cuenta un intercambio.
3. Repite la pasada: después de cada una, el mayor de los que faltaban queda al final.
4. Devuelve la cantidad de intercambios y muestra el arreglo ordenado.

<!-- ojo -->
Se cuentan los intercambios que de verdad ocurren, no las comparaciones.
