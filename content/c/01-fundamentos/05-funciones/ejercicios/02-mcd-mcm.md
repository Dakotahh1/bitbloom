---
title: MCD y MCM
difficulty: media
minutes: 12
tags:
  - funciones
  - while
summary: Calcula el máximo común divisor con el algoritmo de Euclides y úsalo para el mínimo común múltiplo.
hints:
  - 'Euclides: mientras b no sea 0, guarda el resto de a / b, pasa b a la variable a y el resto a b. Cuando b llegue a 0, a es el MCD.'
  - text: El mínimo común múltiplo se obtiene con a / mcd(a, b) * b. Dividir primero evita números demasiado grandes.
    after: 2
tests:
  - in: 12 18
    out: |
      MCD: 6
      MCM: 36
  - in: 7 5
    out: |
      MCD: 1
      MCM: 35
  - in: 100 75
    hidden: true
    out: |
      MCD: 25
      MCM: 300
  - in: 21 21
    hidden: true
    out: |
      MCD: 21
      MCM: 21
---

Escribe dos funciones:

- `int mcd(int a, int b)`, que calcula el máximo común divisor con el algoritmo de Euclides.
- `int mcm(int a, int b)`, que calcula el mínimo común múltiplo usando `mcd`.

El algoritmo de Euclides dice que el MCD de `a` y `b` es el mismo que el de `b` y el resto de `a / b`. Se repite hasta que el resto sea 0. Por ejemplo, para 12 y 18: (12, 18), luego (18, 12), luego (12, 6), luego (6, 0); el MCD es 6.

Lee dos enteros positivos y muestra ambos resultados.

Con la entrada `12 18`:

```output
MCD: 6
MCM: 36
```

<!-- plantilla -->
```c
#include <stdio.h>

int mcd(int a, int b) {

}

int mcm(int a, int b) {

}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int mcd(int a, int b) {
    while (b != 0) {
        int resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

int mcm(int a, int b) {
    return a / mcd(a, b) * b;
}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("MCD: %d\n", mcd(a, b));
    printf("MCM: %d\n", mcm(a, b));
    return 0;
}
```

<!-- explicacion -->
Euclides es mucho más rápido que probar todos los divisores. Como los parámetros son copias, se pueden modificar dentro de `mcd` sin afectar las variables de `main`. Y `mcm` reutiliza `mcd` en vez de repetir la lógica: esa es la gracia de separar en funciones.

<!-- pasos -->
1. Para el MCD, repite mientras el segundo número no sea cero.
2. En cada vuelta calcula el resto. Después, el segundo pasa a ser el primero y el resto pasa a ser el segundo.
3. Cuando el segundo llega a cero, el primero es la respuesta.
4. Para el MCM, divide uno de los números originales por el MCD y multiplícalo por el otro.

<!-- ojo -->
Sigue el ejemplo del enunciado: cada pareja nueva es el segundo número y el resto, hasta que el resto sea cero.
