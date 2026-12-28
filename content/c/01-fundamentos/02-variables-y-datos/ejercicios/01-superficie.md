---
title: Superficie de un terreno
difficulty: facil
minutes: 5
tags:
  - scanf
  - float
summary: Lee el largo y el ancho de un terreno y calcula su superficie.
hints:
  - Usa variables float y lee las dos con un solo scanf("%f %f", ...).
  - text: Para mostrar dos decimales el formato es %.2f.
    after: 2
tests:
  - in: 4 3.5
    out: |
      Superficie: 14.00
  - in: 2.5 2
    out: |
      Superficie: 5.00
  - in: 10 0.25
    hidden: true
    out: |
      Superficie: 2.50
  - in: 12.5 8
    hidden: true
    out: |
      Superficie: 100.00
---

Una inmobiliaria necesita calcular la superficie de terrenos rectangulares. Lee el largo y el ancho (pueden tener decimales) y muestra la superficie con dos decimales.

Con la entrada `4 3.5`:

```output
Superficie: 14.00
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    float largo, ancho;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    float largo, ancho;
    scanf("%f %f", &largo, &ancho);
    printf("Superficie: %.2f\n", largo * ancho);
    return 0;
}
```

<!-- explicacion -->
Como las medidas pueden tener decimales, se guardan en `float` y se leen con `%f`. El producto se calcula directo dentro del `printf` y `%.2f` lo muestra con dos decimales.

<!-- pasos -->
1. Prepara dos variables que puedan guardar decimales, una para el largo y otra para el ancho.
2. Lee las dos medidas.
3. Multiplícalas y muestra el resultado con dos decimales.

<!-- ojo -->
Las medidas pueden traer decimales, y la respuesta lleva siempre dos.
