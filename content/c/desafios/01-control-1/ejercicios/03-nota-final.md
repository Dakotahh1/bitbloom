---
title: Nota final
difficulty: media
minutes: 10
tags:
  - float
  - if
summary: Promedia tres notas y decide si el ramo está aprobado.
tests:
  - in: "5.5 6.0 4.5"
    out: |
      Promedio: 5.3
      Aprobado
  - in: "3.0 4.0 3.5"
    out: |
      Promedio: 3.5
      Reprobado
  - in: "4.0 4.0 4.0"
    out: |
      Promedio: 4.0
      Aprobado
    hidden: true
---

En la escala chilena las notas van de 1.0 a 7.0 y se aprueba con promedio 4.0 o más. Lee tres notas con decimales, muestra el promedio con un decimal y luego `Aprobado` o `Reprobado`.

```output
Promedio: 5.3
Aprobado
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    float n1, n2, n3;
    scanf("%f %f %f", &n1, &n2, &n3);
    float promedio = (n1 + n2 + n3) / 3;
    printf("Promedio: %.1f\n", promedio);
    if (promedio >= 4.0) {
        printf("Aprobado\n");
    } else {
        printf("Reprobado\n");
    }
    return 0;
}
```

<!-- explicacion -->
Las notas tienen decimales, así que se leen con `%f` en variables `float`. Como `n1 + n2 + n3` ya es `float`, la división por 3 conserva los decimales. `%.1f` muestra el promedio con un decimal.
