---
title: Distancia entre dos puntos
difficulty: facil
minutes: 8
tags:
  - struct
  - math.h
summary: Define un struct Punto y una función que calcule la distancia entre dos puntos.
hints:
  - La distancia entre (x1, y1) y (x2, y2) es la raíz de (x2 - x1)² + (y2 - y1)².
  - text: La función recibe dos Punto por valor y devuelve un double. Usa sqrt de math.h.
    after: 2
tests:
  - in: |-
      0 0
      3 4
    out: |
      Distancia: 5.00
  - in: |-
      1.5 -2
      1.5 6
    out: |
      Distancia: 8.00
  - in: |-
      -3 -3
      2 9
    hidden: true
    out: |
      Distancia: 13.00
  - in: |-
      2 2
      2 2
    hidden: true
    out: |
      Distancia: 0.00
---

Define el tipo `Punto` con los campos `x` e `y` (ambos `double`) y la función `double distancia(Punto a, Punto b)`.

Lee dos puntos, uno por línea, y muestra la distancia entre ellos con dos decimales.

Con la entrada:

```
0 0
3 4
```

La salida es:

```output
Distancia: 5.00
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <math.h>

typedef struct {

} Punto;

int main(void) {

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <math.h>

typedef struct {
    double x;
    double y;
} Punto;

double distancia(Punto a, Punto b) {
    double dx = b.x - a.x;
    double dy = b.y - a.y;
    return sqrt(dx * dx + dy * dy);
}

int main(void) {
    Punto p, q;
    scanf("%lf %lf", &p.x, &p.y);
    scanf("%lf %lf", &q.x, &q.y);
    printf("Distancia: %.2f\n", distancia(p, q));
    return 0;
}
```

<!-- explicacion -->
Agrupar `x` e `y` en un `Punto` hace que la función reciba dos parámetros en vez de cuatro, y que se lea como lo que es: la distancia entre dos puntos. Los campos se leen con `&p.x`, porque `scanf` necesita la dirección de cada campo.

<!-- pasos -->
1. Define el tipo con sus dos campos decimales.
2. Lee los dos puntos, cada uno en su propia variable.
3. En la función, calcula cuánto cambia cada coordenada entre un punto y otro.
4. Eleva las dos diferencias al cuadrado, súmalas y devuelve la raíz.

<!-- ojo -->
Las coordenadas pueden ser negativas, y la distancia lleva dos decimales.
