---
title: De mayor a menor
difficulty: facil
minutes: 8
tags:
  - qsort
summary: Ordena una lista de mayor a menor con qsort y tu propia función de comparación.
hints:
  - Escribe la función de comparación para orden ascendente y después invierte los valores que devuelve.
  - text: Recuerda convertir los parámetros con *(const int *)a antes de comparar.
    after: 2
tests:
  - in: |-
      6
      15 3 42 8 23 16
    out: |
      42 23 16 15 8 3
  - in: |-
      3
      -1 -5 0
    out: |
      0 -1 -5
  - in: |-
      8
      7 7 1 9 3 9 2 5
    hidden: true
    out: |
      9 9 7 7 5 3 2 1
---

Lee `n` (entre 1 y 1000) y `n` enteros. Ordénalos de mayor a menor usando `qsort` y muéstralos separados por un espacio.

Con la entrada:

```
6
15 3 42 8 23 16
```

La salida es:

```output
42 23 16 15 8 3
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int descendente(const void *a, const void *b) {

}

int main(void) {
    int v[1000];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int descendente(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    if (x > y) return -1;
    if (x < y) return 1;
    return 0;
}

int main(void) {
    int v[1000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    qsort(v, n, sizeof(int), descendente);
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", v[i]);
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
Para orden descendente, cuando `x` es mayor la función responde negativo, es decir, "x va antes". `qsort` hace el resto. Fíjate que se le pasa `n` y no 1000: solo se ordenan los elementos que de verdad se usaron.

<!-- pasos -->
1. Lee los números en el arreglo.
2. Escribe la función de comparación: convierte los dos punteros y lee sus valores.
3. Para que el mayor vaya antes, responde negativo cuando el primero es más grande.
4. Ordena con la función de la biblioteca y muestra el resultado separado por espacios.

<!-- ojo -->
Entre dos negativos, el mayor es el que está más cerca de cero.
