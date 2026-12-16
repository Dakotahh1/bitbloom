---
title: Tres en orden
difficulty: facil
minutes: 8
tags:
  - punteros
summary: Ordena tres variables de main desde una función que recibe sus direcciones.
hints:
  - intercambiar recibe dos direcciones. Guarda *a en una variable auxiliar antes de sobrescribirlo.
  - text: Con tres comparaciones basta. Compara a con b, después b con c y por último otra vez a con b, intercambiando cuando estén al revés.
    after: 2
tests:
  - in: 9 2 5
    out: |
      2 5 9
  - in: 1 2 3
    out: |
      1 2 3
  - in: 3 2 1
    hidden: true
    out: |
      1 2 3
  - in: 5 5 1
    hidden: true
    out: |
      1 5 5
  - in: -4 0 -9
    hidden: true
    out: |
      -9 -4 0
---

Completa dos funciones:

- `intercambiar(int *a, int *b)`, que intercambia los valores de las dos variables.
- `ordenar(int *a, int *b, int *c)`, que deja los tres valores de menor a mayor usando `intercambiar`.

`main` lee tres enteros, llama a `ordenar` con sus direcciones y los muestra. No lo cambies: el orden tiene que quedar en las variables de `main`.

Con la entrada `9 2 5`:

```output
2 5 9
```

<!-- plantilla -->
```c
#include <stdio.h>

void intercambiar(int *a, int *b) {
}

void ordenar(int *a, int *b, int *c) {
}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    ordenar(&x, &y, &z);
    printf("%d %d %d\n", x, y, z);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void intercambiar(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

void ordenar(int *a, int *b, int *c) {
    if (*a > *b) {
        intercambiar(a, b);
    }
    if (*b > *c) {
        intercambiar(b, c);
    }
    if (*a > *b) {
        intercambiar(a, b);
    }
}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    ordenar(&x, &y, &z);
    printf("%d %d %d\n", x, y, z);
    return 0;
}
```

<!-- explicacion -->
`ordenar` recibe direcciones y se las pasa tal cual a `intercambiar`: `a` ya es un `int *`, así que no lleva `&`. Las dos primeras comparaciones llevan el mayor al final, como una pasada de burbuja, y la tercera ordena los dos que quedan.

Si los parámetros fueran `int` en vez de `int *`, las funciones cambiarían copias y `main` seguiría viendo los valores originales.
