---
title: Contar apariciones
difficulty: facil
minutes: 8
tags:
  - búsqueda lineal
  - arreglos
summary: Responde cuántas veces aparece cada valor consultado y dónde aparece por primera vez.
hints:
  - Para cada consulta, recorre toda la lista contando las coincidencias.
  - text: Guarda la primera posición solo cuando el contador todavía está en 0, es decir, en la primera coincidencia.
    after: 2
tests:
  - in: |-
      8
      3 7 1 7 9 7 2 3
      3
      7 5 3
    out: |
      7 -> cantidad 3, primera posición 2
      5 -> no está
      3 -> cantidad 2, primera posición 1
  - in: |-
      1
      4
      2
      4 0
    out: |
      4 -> cantidad 1, primera posición 1
      0 -> no está
  - in: |-
      6
      -2 -2 -2 5 -2 5
      3
      5 -2 6
    hidden: true
    out: |
      5 -> cantidad 2, primera posición 4
      -2 -> cantidad 4, primera posición 1
      6 -> no está
  - in: |-
      5
      1 2 3 4 5
      1
      5
    hidden: true
    out: |
      5 -> cantidad 1, primera posición 5
---

Lee una lista de `n` enteros (entre 1 y 100) y después `q` consultas. Para cada valor consultado, muestra cuántas veces aparece en la lista y la posición de su primera aparición, contando desde 1. Si no aparece, muestra `no está`.

Con la entrada:

```
8
3 7 1 7 9 7 2 3
3
7 5 3
```

La salida es:

```output
7 -> cantidad 3, primera posición 2
5 -> no está
3 -> cantidad 2, primera posición 1
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int v[100];
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    scanf("%d", &q);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int v[100];
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    scanf("%d", &q);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        int cantidad = 0;
        int primera = 0;
        for (int i = 0; i < n; i++) {
            if (v[i] == x) {
                if (cantidad == 0) {
                    primera = i + 1;
                }
                cantidad++;
            }
        }
        if (cantidad == 0) {
            printf("%d -> no está\n", x);
        } else {
            printf("%d -> cantidad %d, primera posición %d\n", x, cantidad, primera);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Es una búsqueda lineal que no se detiene en la primera coincidencia, porque además hay que contarlas todas. La posición se guarda solo cuando `cantidad` todavía es 0, así las siguientes apariciones no la pisan. Se muestra `i + 1` porque los índices del arreglo parten en 0, pero las posiciones se cuentan desde 1.

<!-- pasos -->
1. Guarda la lista y después lee cada consulta.
2. Para cada una, recorre la lista completa contando las veces que aparece.
3. La primera vez que lo encuentres, anota la posición.
4. Según la cantidad, muestra los dos datos o avisa que no está.

<!-- ojo -->
La posición que se muestra es la de la primera aparición, contando desde 1.
