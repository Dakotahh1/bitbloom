---
title: Promedio de tres notas
difficulty: facil
minutes: 5
tags:
  - double
  - promedio
summary: Lee tres notas con decimales y muestra su promedio con un decimal.
hints:
  - Suma las tres notas y divide el total por 3.
  - text: Usa double, lee con %lf y muestra con %.1f. Los paréntesis importan, porque la división se calcula antes que la suma.
    after: 2
tests:
  - in: 4.5 6.0 5.5
    out: |
      Promedio: 5.3
  - in: 7.0 7.0 6.9
    out: |
      Promedio: 7.0
  - in: 3.2 4.1 2.0
    hidden: true
    out: |
      Promedio: 3.1
  - in: 1.0 1.0 1.1
    hidden: true
    out: |
      Promedio: 1.0
  - in: 6.5 5.8 4.0
    hidden: true
    out: |
      Promedio: 5.4
---

Lee las tres notas de un ramo, en escala de 1.0 a 7.0, y muestra su promedio con un decimal.

Con la entrada `4.5 6.0 5.5`:

```output
Promedio: 5.3
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    double n1, n2, n3;
    scanf("%lf %lf %lf", &n1, &n2, &n3);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    double n1, n2, n3;
    scanf("%lf %lf %lf", &n1, &n2, &n3);
    double promedio = (n1 + n2 + n3) / 3;
    printf("Promedio: %.1f\n", promedio);
    return 0;
}
```

<!-- explicacion -->
Los paréntesis hacen que primero se sumen las tres notas y después se divida el total. Sin ellos, `n1 + n2 + n3 / 3` dividiría solo la tercera nota. `%.1f` se encarga de redondear a un decimal al mostrar.

<!-- pasos -->
1. Lee las tres notas en variables con decimales.
2. Súmalas primero, todas juntas.
3. Divide esa suma por tres y muestra el resultado con un decimal.

<!-- ojo -->
El promedio se muestra con un solo decimal, redondeado.
