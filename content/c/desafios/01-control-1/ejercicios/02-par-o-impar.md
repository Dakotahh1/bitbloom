---
title: ¿Par o impar?
difficulty: facil
minutes: 5
tags:
  - if
  - módulo
summary: Decide si un número entero es par o impar, también para negativos.
tests:
  - in: "8"
    out: |
      par
  - in: "7"
    out: |
      impar
  - in: "-3"
    out: |
      impar
    hidden: true
  - in: "0"
    out: |
      par
    hidden: true
---

Lee un número entero y muestra `par` o `impar`. Ojo: el número puede ser negativo o cero.

```output
par
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("par\n");
    } else {
        printf("impar\n");
    }
    return 0;
}
```

<!-- explicacion -->
Un número es par cuando el resto de dividirlo por 2 es 0. Compara con `== 0` y no con `== 1`: en C, `-3 % 2` da `-1`, así que la condición `n % 2 == 1` falla con los negativos.
