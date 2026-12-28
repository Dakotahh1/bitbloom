---
title: Mezclar dos listas ordenadas
difficulty: dificil
minutes: 15
tags:
  - mezcla
  - ordenamiento
summary: Junta dos listas ya ordenadas en una sola, también ordenada, sin volver a ordenar.
hints:
  - Usa un índice para cada lista. En cada paso, compara los elementos a los que apuntan y copia el menor al resultado.
  - text: Después de copiar un elemento, avanza solo el índice de la lista de donde salió.
    after: 2
  - text: Cuando una de las listas se acaba, copia lo que queda de la otra tal como está, porque ya viene ordenado.
    after: 3
tests:
  - in: |-
      4
      1 4 6 9
      5
      2 3 4 10 11
    out: |
      1 2 3 4 4 6 9 10 11
  - in: |-
      1
      5
      1
      5
    out: |
      5 5
  - in: |-
      3
      1 2 3
      2
      4 5
    hidden: true
    out: |
      1 2 3 4 5
  - in: |-
      2
      10 20
      3
      1 2 3
    hidden: true
    out: |
      1 2 3 10 20
  - in: |-
      5
      -3 -1 0 0 7
      4
      -2 0 8 9
    hidden: true
    out: |
      -3 -2 -1 0 0 0 7 8 9
---

Lee dos listas, cada una precedida por su largo (entre 1 y 100). Las dos vienen ordenadas de menor a mayor. Júntalas en un tercer arreglo, también ordenado, y muéstralo.

No ordenes el resultado con burbuja ni con otro método: aprovecha que las listas ya vienen ordenadas para armarlo en una sola pasada. Si un valor está en las dos, aparece dos veces.

Con la entrada:

```
4
1 4 6 9
5
2 3 4 10 11
```

La salida es:

```output
1 2 3 4 4 6 9 10 11
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int a[100], b[100], resultado[200];
    int n, m;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int a[100], b[100], resultado[200];
    int n, m;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    scanf("%d", &m);
    for (int i = 0; i < m; i++) {
        scanf("%d", &b[i]);
    }
    int i = 0, j = 0, k = 0;
    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            resultado[k] = a[i];
            i++;
        } else {
            resultado[k] = b[j];
            j++;
        }
        k++;
    }
    while (i < n) {
        resultado[k] = a[i];
        i++;
        k++;
    }
    while (j < m) {
        resultado[k] = b[j];
        j++;
        k++;
    }
    for (int p = 0; p < k; p++) {
        if (p > 0) {
            printf(" ");
        }
        printf("%d", resultado[p]);
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
El menor de todos los que faltan siempre está al frente de una de las dos listas, porque cada una viene ordenada. Por eso basta comparar `a[i]` con `b[j]`, copiar el menor y avanzar en esa lista. Cuando una se agota, lo que queda de la otra ya está en orden y se copia completo. Cada elemento se mira una sola vez, mucho menos trabajo que juntar todo y ordenar de nuevo. Esta mezcla es la base del método de ordenamiento por mezcla, *merge sort*.

<!-- pasos -->
1. Usa una posición para cada lista, las dos al principio.
2. Compara los dos elementos que están en esas posiciones y copia el menor al resultado.
3. Avanza solo en la lista de donde lo sacaste.
4. Cuando una lista se acabe, copia todo lo que queda de la otra.

<!-- ojo -->
Un valor que está en las dos listas aparece dos veces, y una lista puede acabarse mucho antes que la otra.
