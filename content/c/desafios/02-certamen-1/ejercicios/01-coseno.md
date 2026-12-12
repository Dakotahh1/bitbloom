---
title: Aproximación del coseno
difficulty: media
minutes: 30
tags:
  - funciones
  - series
summary: Aproxima cos(x) con su serie usando funciones propias de potencia y factorial, sin math.h.
tests:
  - in: 1.0 5
    out: |
      0.540303
  - in: 0 3
    out: |
      1.000000
  - in: 3.14159 10
    hidden: true
    out: |
      -1.000000
  - in: -2.5 8
    hidden: true
    out: |
      -0.801144
---

El coseno de `x` (en radianes) se puede aproximar con la serie:

cos(x) = 1 - x²/2! + x⁴/4! - x⁶/6! + x⁸/8! - ...

Los exponentes son los números pares y los signos se alternan. Desarrolla un programa modular que:

- Lea un número real `x` y un entero `n` (entre 1 y 15), la cantidad de términos a sumar.
- Calcule la aproximación sumando los primeros `n` términos.
- Muestre el resultado con 6 decimales.

Debes implementar y usar estas funciones, **sin incluir `math.h`**:

- `double potencia(double base, int exponente)`
- `double factorial(int n)`
- `double coseno(double x, int n)`

Con la entrada `1.0 5`:

```output
0.540303
```

<!-- plantilla -->
```c
#include <stdio.h>

double potencia(double base, int exponente) {

}

double factorial(int n) {

}

double coseno(double x, int n) {

}

int main(void) {
    double x;
    int n;
    scanf("%lf %d", &x, &n);
    printf("%.6f\n", coseno(x, n));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

double potencia(double base, int exponente) {
    double r = 1;
    for (int i = 0; i < exponente; i++) {
        r *= base;
    }
    return r;
}

double factorial(int n) {
    double r = 1;
    for (int i = 2; i <= n; i++) {
        r *= i;
    }
    return r;
}

double coseno(double x, int n) {
    double suma = 0;
    for (int k = 0; k < n; k++) {
        double termino = potencia(x, 2 * k) / factorial(2 * k);
        if (k % 2 == 0) {
            suma += termino;
        } else {
            suma -= termino;
        }
    }
    return suma;
}

int main(void) {
    double x;
    int n;
    scanf("%lf %d", &x, &n);
    printf("%.6f\n", coseno(x, n));
    return 0;
}
```

<!-- explicacion -->
El término `k` tiene exponente `2k` y se suma si `k` es par o se resta si es impar. Las tres funciones se apoyan entre sí y `main` solo lee y muestra.
