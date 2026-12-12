---
title: Ventas de la semana
difficulty: facil
minutes: 15
tags:
  - arreglos
summary: Encuentra el mejor día de ventas y cuántos días quedaron bajo el promedio.
tests:
  - in: 120 340 90 410 220 410 75
    out: |
      Mejor día: 4 (410)
      Bajo el promedio: 4
  - in: 50 50 50 50 50 50 50
    out: |
      Mejor día: 1 (50)
      Bajo el promedio: 0
  - in: 0 10 20 30 40 50 60
    hidden: true
    out: |
      Mejor día: 7 (60)
      Bajo el promedio: 3
---

Lee las ventas de los 7 días de una semana (enteros) y guárdalas en un arreglo. Muestra cuál fue el mejor día (del 1 al 7; si hay empate, el primero), con su venta, y cuántos días vendieron menos que el promedio.

Con la entrada `120 340 90 410 220 410 75`:

```output
Mejor día: 4 (410)
Bajo el promedio: 4
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int ventas[7];

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int ventas[7];
    int suma = 0, mejor = 0;
    for (int i = 0; i < 7; i++) {
        scanf("%d", &ventas[i]);
        suma += ventas[i];
        if (ventas[i] > ventas[mejor]) {
            mejor = i;
        }
    }
    float promedio = suma / 7.0f;
    int bajo = 0;
    for (int i = 0; i < 7; i++) {
        if (ventas[i] < promedio) {
            bajo++;
        }
    }
    printf("Mejor día: %d (%d)\n", mejor + 1, ventas[mejor]);
    printf("Bajo el promedio: %d\n", bajo);
    return 0;
}
```

<!-- explicacion -->
El mejor día se puede ir actualizando mientras se lee, porque `ventas[i]` ya está guardado al compararlo. El conteo bajo el promedio necesita una segunda pasada.
