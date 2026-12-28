---
title: Rotar tres valores
difficulty: facil
minutes: 8
tags:
  - punteros
  - intercambio
summary: Escribe una función que rote tres variables a través de punteros y úsala varias veces.
hints:
  - Igual que al intercambiar dos variables, necesitas una variable auxiliar para no perder el primer valor.
  - text: Guarda *a en una auxiliar, después haz *a = *b y *b = *c, y al final *c = auxiliar.
    after: 2
tests:
  - in: 1 2 3 2
    out: |
      2 3 1
      3 1 2
  - in: 5 6 7 3
    out: |
      6 7 5
      7 5 6
      5 6 7
  - in: 9 8 7 1
    hidden: true
    out: |
      8 7 9
  - in: 1 1 2 4
    hidden: true
    out: |
      1 2 1
      2 1 1
      1 1 2
      1 2 1
---

Escribe la función `void rotar(int *a, int *b, int *c)`, que mueve los valores una posición hacia la izquierda: `a` recibe el valor de `b`, `b` el de `c`, y `c` el que tenía `a`.

Lee tres enteros y la cantidad de rotaciones `k` (al menos 1). Aplica la rotación `k` veces y muestra los tres valores después de cada una.

Con la entrada `1 2 3 2`:

```output
2 3 1
3 1 2
```

<!-- plantilla -->
```c
#include <stdio.h>

void rotar(int *a, int *b, int *c) {

}

int main(void) {
    int a, b, c, k;
    scanf("%d %d %d %d", &a, &b, &c, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void rotar(int *a, int *b, int *c) {
    int primero = *a;
    *a = *b;
    *b = *c;
    *c = primero;
}

int main(void) {
    int a, b, c, k;
    scanf("%d %d %d %d", &a, &b, &c, &k);
    for (int i = 0; i < k; i++) {
        rotar(&a, &b, &c);
        printf("%d %d %d\n", a, b, c);
    }
    return 0;
}
```

<!-- explicacion -->
Si la función empezara con `*a = *b`, el valor original de `a` se perdería antes de llegar a `c`. Guardarlo primero en `primero` resuelve el problema, igual que en un intercambio de dos variables. Como la función trabaja sobre las variables de `main` a través de sus direcciones, cada rotación parte desde el resultado de la anterior.

<!-- pasos -->
1. Guarda aparte el primer valor antes de que otro lo reemplace.
2. Mueve el segundo al lugar del primero y el tercero al del segundo.
3. Deja el valor guardado en el tercer lugar.
4. Repite la rotación las veces que te piden y muestra los tres valores después de cada una.

<!-- ojo -->
Cada rotación parte de como quedaron los valores en la anterior.
