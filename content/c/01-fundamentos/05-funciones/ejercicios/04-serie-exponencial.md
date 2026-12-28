---
title: Aproximar e elevado a x
difficulty: dificil
minutes: 18
tags:
  - funciones
  - series
  - double
summary: Aproxima e^x sumando los primeros términos de su serie, con funciones propias de factorial y potencia.
hints:
  - El término número k (partiendo en 0) es x elevado a k dividido por el factorial de k. Para k = 0 el término vale 1.
  - text: Usa double tanto para la potencia como para el factorial. El factorial de 20 es enorme y no cabe en un int.
    after: 2
  - text: En aproximar, un ciclo de k = 0 hasta k = n - 1 que acumule potencia(x, k) / factorial(k).
    after: 3
tests:
  - in: 1 10
    out: |
      2.718282
  - in: 2 1
    out: |
      1.000000
  - in: 0.5 5
    hidden: true
    out: |
      1.648438
  - in: -1 15
    hidden: true
    out: |
      0.367879
  - in: 3 20
    hidden: true
    out: |
      20.085537
---

El número e elevado a x se puede aproximar sumando los primeros términos de esta serie:

e^x = 1 + x + x²/2! + x³/3! + x⁴/4! + ...

Mientras más términos sumas, mejor es la aproximación. Escribe un programa modular con estas funciones:

- `double potencia(double base, int exponente)`, sin usar `pow`.
- `double factorial(int n)`.
- `double aproximar(double x, int n)`, que suma los primeros `n` términos de la serie.

Lee un número real `x` y un entero `n` (entre 1 y 20), y muestra la aproximación con 6 decimales.

Con la entrada `1 10`:

```output
2.718282
```

<!-- plantilla -->
```c
#include <stdio.h>

double potencia(double base, int exponente) {

}

double factorial(int n) {

}

double aproximar(double x, int n) {

}

int main(void) {
    double x;
    int n;
    scanf("%lf %d", &x, &n);
    printf("%.6f\n", aproximar(x, n));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

double potencia(double base, int exponente) {
    double resultado = 1;
    for (int i = 0; i < exponente; i++) {
        resultado *= base;
    }
    return resultado;
}

double factorial(int n) {
    double resultado = 1;
    for (int i = 2; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

double aproximar(double x, int n) {
    double suma = 0;
    for (int k = 0; k < n; k++) {
        suma += potencia(x, k) / factorial(k);
    }
    return suma;
}

int main(void) {
    double x;
    int n;
    scanf("%lf %d", &x, &n);
    printf("%.6f\n", aproximar(x, n));
    return 0;
}
```

<!-- explicacion -->
Cada función resuelve una sola parte, y `aproximar` las combina. Hay dos detalles: el factorial de 0 es 1, y por eso `factorial` parte con `resultado = 1` aunque el ciclo no dé vueltas; y se usa `double` porque los factoriales superan rápidamente el límite de un `int`. Este tipo de ejercicio, con una serie y funciones obligatorias, es muy común en los certámenes.

<!-- pasos -->
1. Escribe la potencia y el factorial, cada uno con su ciclo.
2. En la función que aproxima, parte con la suma en cero.
3. Recorre los términos contando desde cero: cada uno es la potencia dividida por el factorial del mismo número.
4. Suma exactamente la cantidad de términos que te piden.

<!-- ojo -->
El primer término de la serie es el 1, y también se cuenta.
