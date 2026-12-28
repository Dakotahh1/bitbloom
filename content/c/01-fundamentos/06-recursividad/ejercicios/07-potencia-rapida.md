---
title: Potencia rápida
difficulty: media
minutes: 12
tags:
  - recursividad
  - long long
summary: Calcula una potencia partiendo el exponente por la mitad en cada llamada.
hints:
  - El caso base es el exponente 0, que da 1.
  - text: Calcula primero la potencia con la mitad del exponente y guárdala en una variable. Así la llamada recursiva se hace una sola vez.
    after: 2
  - text: Si el exponente es par, el resultado es esa mitad al cuadrado. Si es impar, además se multiplica una vez más por la base.
    after: 3
tests:
  - in: 2 10
    out: |
      1024
  - in: 3 0
    out: |
      1
  - in: 2 62
    hidden: true
    out: |
      4611686018427387904
  - in: -2 5
    hidden: true
    out: |
      -32
  - in: 7 15
    hidden: true
    out: |
      4747561509943
  - in: 10 18
    hidden: true
    out: |
      1000000000000000000
---

Para calcular 2 elevado a 10 no hace falta multiplicar diez veces. Basta con calcular 2 elevado a 5 y multiplicar el resultado por sí mismo:

- si el exponente es par, `b^e = b^(e/2) · b^(e/2)`;
- si es impar, `b^e = b^(e/2) · b^(e/2) · b`, con `e/2` en división entera.

Escribe la función recursiva `long long potencia(long long base, int exponente)` que use esa idea. El exponente nunca es negativo y el resultado siempre cabe en un `long long`. Lee la base y el exponente, y muestra la potencia.

Con la entrada `2 10`:

```output
1024
```

<!-- plantilla -->
```c
#include <stdio.h>

long long potencia(long long base, int exponente) {

}

int main(void) {
    long long base;
    int exponente;
    scanf("%lld %d", &base, &exponente);
    printf("%lld\n", potencia(base, exponente));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

long long potencia(long long base, int exponente) {
    if (exponente == 0) {
        return 1;
    }
    long long mitad = potencia(base, exponente / 2);
    if (exponente % 2 == 0) {
        return mitad * mitad;
    }
    return mitad * mitad * base;
}

int main(void) {
    long long base;
    int exponente;
    scanf("%lld %d", &base, &exponente);
    printf("%lld\n", potencia(base, exponente));
    return 0;
}
```

<!-- explicacion -->
Cada llamada parte el exponente por la mitad, así que para el exponente 62 bastan 7 llamadas, en vez de 62 multiplicaciones. Es importante guardar el resultado en `mitad` y usarlo dos veces: si escribieras `potencia(base, exponente / 2) * potencia(base, exponente / 2)`, cada llamada haría dos llamadas más y se perdería toda la ventaja.

<!-- pasos -->
1. El caso más simple es el exponente cero.
2. Para los demás, calcula una sola vez la potencia con la mitad del exponente y guárdala.
3. Si el exponente es par, multiplica ese valor por sí mismo.
4. Si es impar, multiplícalo además por la base.

<!-- ojo -->
Revisa dos situaciones: el exponente cero y los exponentes impares.
