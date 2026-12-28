---
title: De Celsius a Fahrenheit
difficulty: facil
minutes: 5
tags:
  - double
  - fórmulas
summary: Convierte una temperatura de grados Celsius a Fahrenheit, con un decimal.
hints:
  - La fórmula es F = C * 9 / 5 + 32.
  - text: Lee la temperatura como double con %lf y muéstrala con %.1f.
    after: 2
  - text: 'Ojo con 9 / 5: entre enteros da 1. Si multiplicas primero la temperatura, que es double, no pierdes los decimales.'
    after: 3
tests:
  - in: '25'
    out: |
      25.0 °C = 77.0 °F
  - in: '-40'
    out: |
      -40.0 °C = -40.0 °F
  - in: '36.6'
    hidden: true
    out: |
      36.6 °C = 97.9 °F
  - in: '0'
    hidden: true
    out: |
      0.0 °C = 32.0 °F
  - in: '100.5'
    hidden: true
    out: |
      100.5 °C = 212.9 °F
---

Lee una temperatura en grados Celsius, que puede tener decimales, y muéstrala convertida a grados Fahrenheit. Las dos temperaturas van con un decimal.

Con la entrada `25`:

```output
25.0 °C = 77.0 °F
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    double celsius;
    scanf("%lf", &celsius);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    double celsius;
    scanf("%lf", &celsius);
    double fahrenheit = celsius * 9 / 5 + 32;
    printf("%.1f °C = %.1f °F\n", celsius, fahrenheit);
    return 0;
}
```

<!-- explicacion -->
La fórmula multiplica por 9/5 y suma 32. Como `celsius` es `double`, `celsius * 9` ya tiene decimales y la división por 5 no pierde nada. Si escribieras `9 / 5 * celsius`, la división entre los enteros 9 y 5 daría 1 y el resultado sería incorrecto.

<!-- pasos -->
1. Lee la temperatura en una variable que guarde decimales.
2. Para convertirla, multiplica los grados Celsius por nueve quintos y súmale 32.
3. Cuida esa fracción: entre dos enteros, la división pierde los decimales.
4. Muestra las dos temperaturas con un decimal.

<!-- ojo -->
En la salida van las dos temperaturas, la que leíste y la convertida, cada una con un decimal.
