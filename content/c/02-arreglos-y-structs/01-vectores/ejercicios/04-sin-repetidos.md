---
title: Sin repetidos
difficulty: dificil
minutes: 15
tags:
  - arreglos
  - búsqueda
summary: Muestra una lista de números sin repetidos, conservando el orden de la primera aparición.
hints:
  - Usa un segundo arreglo para los números únicos. Para cada número leído, revisa si ya está en ese arreglo.
  - text: Escribe una función que busque un valor en los primeros n elementos de un arreglo y devuelva 1 si lo encuentra.
    after: 2
  - text: Solo si el número no estaba, agrégalo en la posición unicos[cantidad] y aumenta cantidad.
    after: 3
tests:
  - in: |-
      8
      4 7 4 2 7 7 9 2
    out: |
      4 7 2 9
      Distintos: 4
  - in: |-
      4
      1 1 1 1
    out: |
      1
      Distintos: 1
  - in: |-
      6
      5 3 8 1 9 2
    hidden: true
    out: |
      5 3 8 1 9 2
      Distintos: 6
  - in: |-
      10
      -1 0 -1 0 3 3 -1 4 0 4
    hidden: true
    out: |
      -1 0 3 4
      Distintos: 4
---

Lee `n` (entre 1 y 100) y después `n` enteros. Muéstralos sin repetidos, en el orden en que aparecieron por primera vez, separados por un espacio. En la línea siguiente muestra cuántos números distintos había.

Con la entrada:

```
8
4 7 4 2 7 7 9 2
```

La salida es:

```output
4 7 2 9
Distintos: 4
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int contiene(int v[], int n, int valor) {
    for (int i = 0; i < n; i++) {
        if (v[i] == valor) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    int n, x;
    int unicos[100];
    int cantidad = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        if (!contiene(unicos, cantidad, x)) {
            unicos[cantidad] = x;
            cantidad++;
        }
    }

    for (int i = 0; i < cantidad; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", unicos[i]);
    }
    printf("\nDistintos: %d\n", cantidad);
    return 0;
}
```

<!-- explicacion -->
El arreglo `unicos` crece a medida que aparecen números nuevos, y `cantidad` dice cuántas posiciones están en uso. La función `contiene` hace una **búsqueda lineal**: recorre elemento por elemento hasta encontrar el valor. El `return 1` dentro del ciclo corta la búsqueda apenas lo encuentra.

<!-- pasos -->
1. Guarda en un arreglo aparte los números que ya aparecieron, con su propia cantidad.
2. Escribe una función que diga si un valor está en un arreglo.
3. Por cada número leído, pregúntale a esa función. Si es nuevo, agrégalo al arreglo de los distintos.
4. Al final muestra ese arreglo y su cantidad.

<!-- ojo -->
El orden es el de la primera aparición, no de menor a mayor.
