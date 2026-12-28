---
title: Mezclar dos listas ordenadas
difficulty: dificil
minutes: 30
tags:
  - malloc
  - arreglos
summary: Une dos listas ordenadas en un arreglo dinámico nuevo que también queda ordenado, sin volver a ordenar.
tests:
  - in: |-
      4
      1 4 7 10
      3
      2 4 12
    out: |
      1 2 4 4 7 10 12
  - in: |-
      1
      5
      1
      3
    out: |
      3 5
  - in: |-
      3
      -5 0 9
      5
      -8 -1 2 3 20
    hidden: true
    out: |
      -8 -5 -1 0 2 3 9 20
  - in: |-
      2
      1 2
      3
      3 4 5
    hidden: true
    out: |
      1 2 3 4 5
---

Lee `n` y una lista de `n` enteros ordenada de menor a mayor; después `m` y otra lista ordenada de `m` enteros (ambos al menos 1). Guarda cada lista en un arreglo pedido con `malloc`.

Crea con `malloc` un tercer arreglo de `n + m` elementos con todos los números ordenados, recorriendo las dos listas a la vez: en cada paso copia el menor de los dos elementos que estás mirando. No uses `qsort` ni otro ordenamiento. Muestra el resultado y libera toda la memoria.

Con la entrada:

```
4
1 4 7 10
3
2 4 12
```

La salida es:

```output
1 2 4 4 7 10 12
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int *leerLista(int cantidad) {
    int *v = malloc(cantidad * sizeof(int));
    if (v == NULL) {
        return NULL;
    }
    for (int i = 0; i < cantidad; i++) {
        scanf("%d", &v[i]);
    }
    return v;
}

int main(void) {
    int n, m;
    scanf("%d", &n);
    int *a = leerLista(n);
    scanf("%d", &m);
    int *b = leerLista(m);

    int *mezcla = malloc((n + m) * sizeof(int));
    if (a == NULL || b == NULL || mezcla == NULL) {
        free(a);
        free(b);
        free(mezcla);
        return 1;
    }

    int i = 0, j = 0, k = 0;
    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            mezcla[k] = a[i];
            i++;
        } else {
            mezcla[k] = b[j];
            j++;
        }
        k++;
    }
    while (i < n) {
        mezcla[k] = a[i];
        i++;
        k++;
    }
    while (j < m) {
        mezcla[k] = b[j];
        j++;
        k++;
    }

    for (int t = 0; t < n + m; t++) {
        if (t > 0) {
            printf(" ");
        }
        printf("%d", mezcla[t]);
    }
    printf("\n");

    free(a);
    free(b);
    free(mezcla);
    return 0;
}
```

<!-- explicacion -->
Cada índice avanza por su lista: mientras queden elementos en ambas, se copia el menor de los dos actuales. Cuando una se acaba, el resto de la otra ya está ordenado y se copia tal cual. Así la mezcla toma un solo recorrido de `n + m` pasos. Si falta memoria, se liberan los tres punteros: `free` acepta `NULL` y en ese caso no hace nada.
