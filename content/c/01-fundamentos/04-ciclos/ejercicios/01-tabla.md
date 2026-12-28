---
title: Tabla de multiplicar
difficulty: facil
minutes: 5
tags:
  - for
summary: Muestra la tabla de multiplicar de un número, del 1 al 10.
hints:
  - Un for que vaya de 1 a 10 y en cada vuelta muestre n, i y n * i.
tests:
  - in: '7'
    out: |
      7 x 1 = 7
      7 x 2 = 14
      7 x 3 = 21
      7 x 4 = 28
      7 x 5 = 35
      7 x 6 = 42
      7 x 7 = 49
      7 x 8 = 56
      7 x 9 = 63
      7 x 10 = 70
  - in: '1'
    out: |
      1 x 1 = 1
      1 x 2 = 2
      1 x 3 = 3
      1 x 4 = 4
      1 x 5 = 5
      1 x 6 = 6
      1 x 7 = 7
      1 x 8 = 8
      1 x 9 = 9
      1 x 10 = 10
  - in: '12'
    hidden: true
    out: |
      12 x 1 = 12
      12 x 2 = 24
      12 x 3 = 36
      12 x 4 = 48
      12 x 5 = 60
      12 x 6 = 72
      12 x 7 = 84
      12 x 8 = 96
      12 x 9 = 108
      12 x 10 = 120
  - in: '-3'
    hidden: true
    out: |
      -3 x 1 = -3
      -3 x 2 = -6
      -3 x 3 = -9
      -3 x 4 = -12
      -3 x 5 = -15
      -3 x 6 = -18
      -3 x 7 = -21
      -3 x 8 = -24
      -3 x 9 = -27
      -3 x 10 = -30
---

Lee un entero `n` y muestra su tabla de multiplicar del 1 al 10, una multiplicación por línea.

Con la entrada `7`:

```output
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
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

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\n", n, i, n * i);
    }
    return 0;
}
```

<!-- explicacion -->
Como sabemos que son exactamente diez líneas, `for` es la opción natural. La variable `i` cumple dos roles: cuenta las vueltas y es el segundo factor de cada multiplicación.

<!-- pasos -->
1. Lee el número.
2. Repite diez veces, con un contador que vaya del 1 al 10.
3. En cada vuelta muestra una línea: el número, el contador y el producto de los dos.

<!-- ojo -->
El número leído va siempre primero, y la tabla parte en 1, no en 0.

<!-- pregunta -->
```quiz
question: Si la entrada es 3, ¿cuál es la cuarta línea?
options:
  - "4 x 3 = 12"
  - "3 x 4 = 12"
  - "3 x 3 = 9"
answer: 1
explain: Primero va el número que leíste y después el que cambia. La cuarta línea lo multiplica por 4.
```
