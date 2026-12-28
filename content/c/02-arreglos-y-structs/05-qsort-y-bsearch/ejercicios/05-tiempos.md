---
title: Tiempos de una carrera
difficulty: facil
minutes: 8
tags:
  - qsort
  - double
summary: Ordena tiempos con decimales usando qsort y una comparación que no pierda los decimales.
hints:
  - La función de comparación recibe punteros genéricos. Conviértelos a punteros a double para leer los valores.
  - text: No devuelvas la resta de los dos tiempos convertida a entero, porque 10.21 - 10.05 se volvería 0. Compara con if y devuelve -1, 1 o 0.
    after: 2
tests:
  - in: |-
      5
      10.21 9.58 9.99 10.05 9.63
    out: |
      Ordenados: 9.58 9.63 9.99 10.05 10.21
  - in: |-
      1
      12.5
    out: |
      Ordenados: 12.50
  - in: |-
      4
      11.11 11.10 11.01 11.00
    hidden: true
    out: |
      Ordenados: 11.00 11.01 11.10 11.11
  - in: |-
      3
      -1.5 2.25 -1.25
    hidden: true
    out: |
      Ordenados: -1.50 -1.25 2.25
---

Lee la cantidad de corredores (entre 1 y 100) y sus tiempos en segundos, con decimales. Ordénalos de menor a mayor con `qsort` y muéstralos con dos decimales.

Con la entrada:

```
5
10.21 9.58 9.99 10.05 9.63
```

La salida es:

```output
Ordenados: 9.58 9.63 9.99 10.05 10.21
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {

}

int main(void) {
    double tiempos[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%lf", &tiempos[i]);
    }

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {
    double x = *(const double *)a;
    double y = *(const double *)b;
    if (x < y) {
        return -1;
    }
    if (x > y) {
        return 1;
    }
    return 0;
}

int main(void) {
    double tiempos[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%lf", &tiempos[i]);
    }
    qsort(tiempos, n, sizeof(double), comparar);
    printf("Ordenados:");
    for (int i = 0; i < n; i++) {
        printf(" %.2f", tiempos[i]);
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
`qsort` sirve para cualquier tipo porque no sabe qué está ordenando: le entregas el tamaño de cada elemento con `sizeof(double)` y una función que compara dos de ellos. La tentación de escribir `return x - y;` falla con decimales, porque el resultado se convierte a `int` y cualquier diferencia menor que 1 se vuelve 0, como si los tiempos fueran iguales.

<!-- pasos -->
1. Lee los tiempos en el arreglo de decimales.
2. En la función de comparación, convierte los punteros al tipo real de los datos, que aquí no son enteros.
3. Responde según cuál es menor, sin restarlos.
4. Ordena indicando el tamaño de ese mismo tipo y muestra los tiempos con dos decimales.

<!-- ojo -->
Son números con decimales: fíjate en el tipo que usas al comparar y en cuántos decimales muestras.
