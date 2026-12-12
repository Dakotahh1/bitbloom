---
title: Números escalera
difficulty: media
minutes: 30
tags:
  - descomposición numérica
  - funciones
summary: Encuentra los números cuyos dígitos vecinos siempre difieren en exactamente 1.
tests:
  - in: 1 30
    out: |
      1 2 3 4 5 6 7 8 9 10 12 21 23
      Total: 13
  - in: 100 130
    out: |
      101 121 123
      Total: 3
  - in: 4320 4330
    hidden: true
    out: |
      4321 4323
      Total: 2
  - in: 900 989
    hidden: true
    out: |
      987 989
      Total: 2
---

Un número es **escalera** si cada par de dígitos vecinos difiere en exactamente 1, subiendo o bajando. Por ejemplo, 4567, 3212 y 98 son escalera, pero 4568 no lo es. Todos los números de un dígito son escalera.

Escribe la función `int esEscalera(int n)`, que devuelve 1 si `n` es escalera y 0 si no, usando descomposición numérica (sin arreglos ni cadenas).

Lee dos enteros positivos `a` y `b` (con `a <= b`) y muestra en una línea, separados por un espacio, los números escalera entre ellos, inclusive. En la línea siguiente muestra cuántos son. Si no hay ninguno, la primera línea dice `Ninguno`.

Con la entrada `1 30`:

```output
1 2 3 4 5 6 7 8 9 10 12 21 23
Total: 13
```

<!-- plantilla -->
```c
#include <stdio.h>

int esEscalera(int n) {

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

int esEscalera(int n) {
    int anterior = n % 10;
    n /= 10;
    while (n > 0) {
        int actual = n % 10;
        int diferencia = actual - anterior;
        if (diferencia != 1 && diferencia != -1) {
            return 0;
        }
        anterior = actual;
        n /= 10;
    }
    return 1;
}

int main(void) {
    int a, b, total = 0;
    scanf("%d %d", &a, &b);
    for (int i = a; i <= b; i++) {
        if (esEscalera(i)) {
            if (total > 0) {
                printf(" ");
            }
            printf("%d", i);
            total++;
        }
    }
    if (total == 0) {
        printf("Ninguno");
    }
    printf("\nTotal: %d\n", total);
    return 0;
}
```

<!-- explicacion -->
La función recorre los dígitos de derecha a izquierda recordando el anterior, y apenas encuentra un par que no difiere en 1 devuelve 0. Si termina el recorrido sin encontrar ninguno, el número es escalera.
