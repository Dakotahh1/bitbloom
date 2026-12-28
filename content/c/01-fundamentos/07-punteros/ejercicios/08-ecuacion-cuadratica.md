---
title: Ecuación de segundo grado
difficulty: dificil
minutes: 15
tags:
  - punteros
  - math.h
summary: Resuelve una ecuación cuadrática con una función que devuelve cuántas soluciones hay y las entrega por punteros.
hints:
  - El discriminante es b * b - 4 * a * c. Si es negativo no hay soluciones reales, si es 0 hay una y si es positivo hay dos.
  - text: La función devuelve la cantidad de soluciones con return y deja los valores en *x1 y *x2. Con dos soluciones, guárdalas de modo que *x1 sea la menor.
    after: 2
  - text: 'Las soluciones son (-b - raíz) / (2a) y (-b + raíz) / (2a). Si a es negativo, la primera resulta ser la mayor: compáralas antes de guardarlas.'
    after: 3
tests:
  - in: 1 -3 2
    out: |
      Dos soluciones: 1.00 y 2.00
  - in: 1 2 1
    out: |
      Una solución: -1.00
  - in: 1 0 1
    hidden: true
    out: |
      Sin soluciones reales
  - in: 2 -4 -6
    hidden: true
    out: |
      Dos soluciones: -1.00 y 3.00
  - in: -1 0 4
    hidden: true
    out: |
      Dos soluciones: -2.00 y 2.00
  - in: 1 1 -1
    hidden: true
    out: |
      Dos soluciones: -1.62 y 0.62
  - in: 4 4 1
    hidden: true
    out: |
      Una solución: -0.50
---

Una ecuación de segundo grado `ax² + bx + c = 0` puede tener dos, una o ninguna solución real, según su discriminante `b² − 4ac`:

- si es positivo, las soluciones son `(−b − √d) / (2a)` y `(−b + √d) / (2a)`;
- si es 0, hay una sola: `−b / (2a)`;
- si es negativo, no hay soluciones reales.

Escribe la función `int resolver(double a, double b, double c, double *x1, double *x2)`, que devuelve cuántas soluciones hay y deja los valores en `*x1` y `*x2`, con la menor en `*x1`. Lee `a`, `b` y `c` (con `a` distinto de 0) y muestra el resultado con dos decimales.

Con la entrada `1 -3 2`:

```output
Dos soluciones: 1.00 y 2.00
```

Con la entrada `1 2 1`, que tiene una sola:

```output
Una solución: -1.00
```

Si no hay soluciones, muestra `Sin soluciones reales`.

<!-- plantilla -->
```c
#include <stdio.h>
#include <math.h>

int resolver(double a, double b, double c, double *x1, double *x2) {

}

int main(void) {
    double a, b, c, x1, x2;
    scanf("%lf %lf %lf", &a, &b, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <math.h>

int resolver(double a, double b, double c, double *x1, double *x2) {
    double d = b * b - 4 * a * c;
    if (d < 0) {
        return 0;
    }
    if (d == 0) {
        *x1 = -b / (2 * a);
        *x2 = *x1;
        return 1;
    }
    double r1 = (-b - sqrt(d)) / (2 * a);
    double r2 = (-b + sqrt(d)) / (2 * a);
    if (r1 < r2) {
        *x1 = r1;
        *x2 = r2;
    } else {
        *x1 = r2;
        *x2 = r1;
    }
    return 2;
}

int main(void) {
    double a, b, c, x1, x2;
    scanf("%lf %lf %lf", &a, &b, &c);
    int cantidad = resolver(a, b, c, &x1, &x2);
    if (cantidad == 0) {
        printf("Sin soluciones reales\n");
    } else if (cantidad == 1) {
        printf("Una solución: %.2f\n", x1);
    } else {
        printf("Dos soluciones: %.2f y %.2f\n", x1, x2);
    }
    return 0;
}
```

<!-- explicacion -->
La función combina las dos formas de entregar resultados: con `return` dice cuántas soluciones hay, y por los punteros entrega cuáles son. Así `main` sabe cuántos valores mostrar sin revisar el discriminante otra vez. La comparación final importa cuando `a` es negativo: dividir por un número negativo invierte el orden, y `r1` termina siendo la mayor.

<!-- pasos -->
1. Calcula el discriminante.
2. Si es negativo no hay soluciones, y si es cero hay una sola.
3. Si es positivo, calcula las dos y deja la menor en el primer puntero.
4. Devuelve cuántas soluciones encontraste.
5. En la función principal, usa esa cantidad para decidir qué mostrar.

<!-- ojo -->
Cuando a es negativo, la solución que lleva la resta ya no es la menor.

<!-- pregunta -->
```quiz
question: Con la entrada 1 -4 4, ¿qué número devuelve la función?
options:
  - "0"
  - "1"
  - "2"
answer: 1
explain: El discriminante es 16 - 16, que da 0. Entonces hay una sola solución.
```
