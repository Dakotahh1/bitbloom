---
title: ¿Qué triángulo es?
difficulty: media
minutes: 10
tags:
  - if
  - operadores lógicos
summary: Revisa si tres lados forman un triángulo y clasifícalo.
hints:
  - Tres lados forman un triángulo solo si cada lado es menor que la suma de los otros dos.
  - text: Clasifica en orden. Si los tres son iguales es equilátero; si no, basta que dos sean iguales para que sea isósceles.
    after: 2
tests:
  - in: 3 4 5
    out: |
      Escaleno
  - in: 2 2 2
    out: |
      Equilátero
  - in: 1 2 8
    out: |
      No es triángulo
  - in: 5 5 8
    hidden: true
    out: |
      Isósceles
  - in: 7 3 7
    hidden: true
    out: |
      Isósceles
  - in: 1 2 3
    hidden: true
    out: |
      No es triángulo
---

Lee tres enteros positivos que representan los lados de un triángulo.

- Si no pueden formar un triángulo, muestra `No es triángulo`.
- Si los tres lados son iguales, muestra `Equilátero`.
- Si exactamente dos son iguales, muestra `Isósceles`.
- Si los tres son distintos, muestra `Escaleno`.

Tres lados forman un triángulo cuando cada uno es menor que la suma de los otros dos. Por ejemplo, 1, 2 y 8 no sirven, porque 8 es mayor que 1 + 2.

Con la entrada `3 4 5`:

```output
Escaleno
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b + c || b >= a + c || c >= a + b) {
        printf("No es triángulo\n");
    } else if (a == b && b == c) {
        printf("Equilátero\n");
    } else if (a == b || b == c || a == c) {
        printf("Isósceles\n");
    } else {
        printf("Escaleno\n");
    }
    return 0;
}
```

<!-- explicacion -->
Lo primero es descartar los casos imposibles: si algún lado es mayor o igual que la suma de los otros dos, no hay triángulo. Después el orden de las condiciones importa: un triángulo equilátero también tiene dos lados iguales, así que hay que preguntar por él antes que por el isósceles.

<!-- pasos -->
1. Lee los tres lados.
2. Descarta primero los que no forman un triángulo: basta con que un lado sea igual o mayor que la suma de los otros dos.
3. Si lo forman, revisa si los tres son iguales.
4. Si no, revisa si alguna pareja es igual: hay tres parejas posibles.
5. Si nada se cumplió, los tres son distintos.

<!-- ojo -->
Antes de mirar si hay lados iguales, comprueba que de verdad formen un triángulo.
