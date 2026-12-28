---
title: Al revés
difficulty: facil
minutes: 8
tags:
  - arreglos
summary: Lee una lista de números y muéstrala en orden inverso.
hints:
  - Primero lee n y después n números en el arreglo. Para mostrarlos al revés, recorre desde n - 1 hasta 0.
  - text: Para no dejar un espacio al final, muestra el espacio solo entre números.
    after: 2
tests:
  - in: |-
      5
      1 2 3 4 5
    out: |
      5 4 3 2 1
  - in: |-
      1
      42
    out: |
      42
  - in: |-
      8
      10 -3 7 7 0 25 -8 1
    hidden: true
    out: |
      1 -8 25 0 7 7 -3 10
---

Lee un entero `n` (entre 1 y 100) y después `n` enteros. Muéstralos en orden inverso, en una línea y separados por un espacio.

Con la entrada:

```
5
1 2 3 4 5
```

La salida es:

```output
5 4 3 2 1
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    for (int i = n - 1; i >= 0; i--) {
        printf("%d", v[i]);
        if (i > 0) {
            printf(" ");
        }
    }
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
El arreglo se declara con la capacidad máxima (100) y se usa solo hasta `n`. El segundo ciclo cuenta hacia atrás. El espacio se muestra después de cada número menos el último, que es el de índice 0.

<!-- pasos -->
1. Lee la cantidad y guarda los números en el arreglo.
2. Recórrelo desde la última posición usada hasta la primera.
3. Muestra cada número, con un espacio entre uno y otro.
4. Al final, salta de línea.

<!-- ojo -->
Las posiciones se cuentan desde cero, y después del último número no va un espacio.

<!-- pregunta -->
```quiz
question: Si n es 5, ¿en qué posición del arreglo está el primer número que hay que mostrar?
options:
  - En la 5
  - En la 4
  - En la 0
answer: 1
explain: Hay que empezar por el último, y el último de 5 elementos está en la posición 4.
```
