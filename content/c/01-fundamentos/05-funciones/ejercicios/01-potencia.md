---
title: Potencia sin pow
difficulty: facil
minutes: 8
tags:
  - funciones
  - acumulador
summary: Escribe una función que calcule una potencia multiplicando, sin usar pow.
hints:
  - Una potencia es multiplicar la base por sí misma tantas veces como diga el exponente. Parte con resultado = 1.
  - text: Recuerda que cualquier número elevado a 0 es 1. Si el ciclo no da ninguna vuelta, el resultado queda en 1, que es justo lo correcto.
    after: 2
tests:
  - in: 2 10
    out: |
      1024
  - in: 5 0
    out: |
      1
  - in: -3 3
    hidden: true
    out: |
      -27
  - in: 7 15
    hidden: true
    out: |
      4747561509943
---

Escribe la función `long long potencia(int base, int exponente)`, que calcula `base` elevado a `exponente` usando un ciclo. No uses `pow`. El exponente nunca es negativo.

En `main`, lee la base y el exponente, y muestra el resultado usando tu función.

Con la entrada `2 10`:

```output
1024
```

<!-- plantilla -->
```c
#include <stdio.h>

long long potencia(int base, int exponente) {

}

int main(void) {
    int base, exponente;
    scanf("%d %d", &base, &exponente);
    printf("%lld\n", potencia(base, exponente));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

long long potencia(int base, int exponente) {
    long long resultado = 1;
    for (int i = 0; i < exponente; i++) {
        resultado *= base;
    }
    return resultado;
}

int main(void) {
    int base, exponente;
    scanf("%d %d", &base, &exponente);
    printf("%lld\n", potencia(base, exponente));
    return 0;
}
```

<!-- explicacion -->
El resultado parte en 1 porque es el valor neutro de la multiplicación. Se usa `long long` porque las potencias crecen muy rápido y un `int` se desborda pronto: 7 elevado a 15 ya no cabe en él. En `printf`, el formato de `long long` es `%lld`.

<!-- pasos -->
1. Dentro de la función, parte con un resultado de 1.
2. Multiplícalo por la base tantas veces como diga el exponente.
3. Devuelve el resultado.
4. En la función principal, lee los dos números y muestra lo que devuelve tu función.

<!-- ojo -->
Piensa qué tiene que salir cuando el exponente es cero.
