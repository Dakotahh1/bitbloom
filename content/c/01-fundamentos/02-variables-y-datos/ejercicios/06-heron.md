---
title: El área con la fórmula de Herón
difficulty: media
minutes: 10
tags:
  - math.h
  - sqrt
summary: Calcula el perímetro y el área de un triángulo a partir de sus tres lados.
hints:
  - El semiperímetro s es la mitad de la suma de los tres lados.
  - text: El área es la raíz cuadrada de s * (s - a) * (s - b) * (s - c). Para la raíz, incluye math.h y usa sqrt.
    after: 2
tests:
  - in: 3 4 5
    out: |
      Perímetro: 12.00
      Área: 6.00
  - in: 7 8 9
    out: |
      Perímetro: 24.00
      Área: 26.83
  - in: 5 5 6
    hidden: true
    out: |
      Perímetro: 16.00
      Área: 12.00
  - in: 2.5 3.5 4
    hidden: true
    out: |
      Perímetro: 10.00
      Área: 4.33
  - in: 10 10 10
    hidden: true
    out: |
      Perímetro: 30.00
      Área: 43.30
---

La fórmula de Herón calcula el área de un triángulo usando solo sus lados. Primero se calcula el semiperímetro, la mitad del perímetro:

`s = (a + b + c) / 2`

y después el área:

`área = raíz de s · (s − a) · (s − b) · (s − c)`

Lee los tres lados (pueden tener decimales) y muestra el perímetro y el área con dos decimales. Los lados siempre forman un triángulo.

Con la entrada `3 4 5`:

```output
Perímetro: 12.00
Área: 6.00
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    double s = (a + b + c) / 2;
    double area = sqrt(s * (s - a) * (s - b) * (s - c));
    printf("Perímetro: %.2f\n", a + b + c);
    printf("Área: %.2f\n", area);
    return 0;
}
```

<!-- explicacion -->
Guardar el semiperímetro en una variable evita repetir `(a + b + c) / 2` cuatro veces dentro de la raíz. Como los lados son `double`, la división por 2 conserva los decimales. `sqrt` viene de `math.h` y recibe el producto completo.

<!-- pasos -->
1. Lee los tres lados en variables con decimales.
2. Súmalos para tener el perímetro.
3. Calcula el semiperímetro, que es la mitad, y guárdalo: aparece cuatro veces en la fórmula.
4. Multiplica los cuatro factores y saca la raíz cuadrada del producto.
5. Muestra el perímetro y el área con dos decimales.

<!-- ojo -->
Se muestra el perímetro completo. El semiperímetro solo sirve para calcular el área.
