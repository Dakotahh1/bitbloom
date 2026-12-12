---
title: Tres en orden
difficulty: facil
minutes: 20
tags:
  - punteros
  - funciones
summary: Ordena tres variables usando una función que recibe punteros.
tests:
  - in: 9 2 5
    out: |
      2 5 9
      Rango: 7
  - in: 1 2 3
    out: |
      1 2 3
      Rango: 2
  - in: 7 7 1
    hidden: true
    out: |
      1 7 7
      Rango: 6
  - in: -4 10 -9
    hidden: true
    out: |
      -9 -4 10
      Rango: 19
---

Escribe la función `void ordenarTres(int *a, int *b, int *c)`, que deja los tres valores en orden ascendente: el menor en `*a` y el mayor en `*c`. Puedes escribir una función auxiliar para intercambiar dos valores.

En `main`, lee tres enteros, ordénalos con tu función y muéstralos. En la línea siguiente muestra el rango (el mayor menos el menor).

Con la entrada `9 2 5`:

```output
2 5 9
Rango: 7
```

<!-- plantilla -->
```c
#include <stdio.h>

void ordenarTres(int *a, int *b, int *c) {

}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    ordenarTres(&x, &y, &z);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void intercambiar(int *p, int *q) {
    int aux = *p;
    *p = *q;
    *q = aux;
}

void ordenarTres(int *a, int *b, int *c) {
    if (*a > *b) intercambiar(a, b);
    if (*b > *c) intercambiar(b, c);
    if (*a > *b) intercambiar(a, b);
}

int main(void) {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    ordenarTres(&x, &y, &z);
    printf("%d %d %d\n", x, y, z);
    printf("Rango: %d\n", z - x);
    return 0;
}
```

<!-- explicacion -->
Tres comparaciones bastan: la segunda deja el mayor al final y la tercera corrige los dos primeros. Dentro de `ordenarTres`, `a`, `b` y `c` ya son punteros, así que se pasan tal cual a `intercambiar`, sin `&`.
