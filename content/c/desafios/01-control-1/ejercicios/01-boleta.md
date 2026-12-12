---
title: Boleta del almacén
difficulty: facil
minutes: 6
tags:
  - scanf
  - aritmética
summary: Calcula el total a pagar a partir del precio y la cantidad.
tests:
  - in: "1990 3"
    out: |
      Total: 5970
  - in: "500 1"
    out: |
      Total: 500
  - in: "1250 12"
    out: |
      Total: 15000
    hidden: true
---

Don Luis anota en su almacén el precio de un producto (en pesos, sin decimales) y cuántas unidades lleva el cliente. Escribe un programa que lea esos dos números enteros y muestre el total.

```output
Total: 5970
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int precio, cantidad;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int precio, cantidad;
    scanf("%d %d", &precio, &cantidad);
    printf("Total: %d\n", precio * cantidad);
    return 0;
}
```

<!-- explicacion -->
Un solo `scanf` puede leer los dos números si pones dos `%d`. Después basta con multiplicar dentro del `printf`.
