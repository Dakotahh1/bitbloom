---
title: Pares que no se pasan
difficulty: media
minutes: 18
tags:
  - complejidad
  - dos punteros
summary: Cuenta los pares de un arreglo ordenado cuya suma no pasa de k, en una sola pasada.
hints:
  - Pon i en el comienzo y j en el final. Si a[i] + a[j] <= k, entonces a[i] sumado con cualquiera entre i + 1 y j tampoco se pasa.
  - text: En ese caso suma j - i pares de una vez y avanza i. Si no, retrocede j. Termina cuando i y j se juntan.
    after: 2
  - text: La cantidad de pares puede pasar de 2 000 millones. Usa long long.
    after: 3
tests:
  - in: 6 1000000 3
    out: |
      Datos: 43812 516633 653533 667951 819621 931867
      Pares: 5
  - in: 5 0 1
    out: |
      Datos: 310654 337887 589156 862832 872603
      Pares: 0
  - in: 8 900000 21
    hidden: true
    out: |
      Datos: 90120 232930 306643 307612 316801 387378 415747 636703
      Pares: 23
  - in: 200000 1000000 5
    hidden: true
    out: |
      Pares: 10221675955
  - in: 200000 300000 8
    hidden: true
    out: |
      Pares: 915663821
---

La entrada trae `n`, `k` y una semilla. La plantilla genera `n` datos entre 0 y 999 999 y los ordena de menor a mayor. Completa `contarPares`, que cuenta los pares de posiciones `i < j` con `a[i] + a[j] <= k`.

Con la entrada `6 1000000 3`:

```output
Datos: 43812 516633 653533 667951 819621 931867
Pares: 5
```

Las pruebas grandes tienen 200 000 datos, unos 20 000 millones de pares posibles. Revisarlos todos no alcanza: usa dos punteros.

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

long long contarPares(int *a, int n, int k) {
    return 0;
}

int main(void) {
    int n, k;
    scanf("%d %d %u", &n, &k, &semilla);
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
    printf("Pares: %lld\n", contarPares(a, n, k));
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

long long contarPares(int *a, int n, int k) {
    long long pares = 0;
    int i = 0, j = n - 1;
    while (i < j) {
        if (a[i] + a[j] <= k) {
            pares += j - i;
            i++;
        } else {
            j--;
        }
    }
    return pares;
}

int main(void) {
    int n, k;
    scanf("%d %d %u", &n, &k, &semilla);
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
    printf("Pares: %lld\n", contarPares(a, n, k));
    free(a);
    return 0;
}
```

<!-- explicacion -->
Cuando `a[i] + a[j] <= k`, como el arreglo está ordenado, `a[i]` sumado con cualquier dato entre las posiciones `i + 1` y `j` tampoco se pasa: son `j - i` pares que se cuentan de una vez, y `a[i]` ya no participa en ningún par nuevo. Cuando la suma se pasa, `a[j]` se pasa con cualquier dato que quede, porque `a[i]` es el menor, y se descarta.

Cada paso descarta un extremo, así que el ciclo da a lo más `n` vueltas. Ordenar cuesta O(n log n) y es la parte más cara del programa; contar todos los pares uno por uno sería O(n²).

<!-- pasos -->
1. Pon un índice en cada extremo del arreglo ordenado.
2. Si el menor y el mayor no se pasan, el menor tampoco se pasa con ninguno de los que hay entre los dos.
3. Cuenta todos esos pares de una vez y avanza el índice de la izquierda.
4. Si se pasan, el mayor ya no sirve con ninguno: retrocede el de la derecha.
5. Termina cuando los índices se juntan.

<!-- ojo -->
Los pares se cuentan de a muchos, y no de a uno.

<!-- pregunta -->
```quiz
question: Los datos son 1, 4, 6 y 9, y k es 10. ¿Cuántos pares no se pasan?
options:
  - "2"
  - "4"
  - "6"
answer: 1
explain: Son 1 con 4, 1 con 6, 1 con 9 y 4 con 6. Sumar justo 10 también vale.
```
