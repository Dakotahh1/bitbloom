---
title: Suma de los pares
difficulty: facil
minutes: 6
tags:
  - for
  - acumuladores
summary: Cuenta y suma los números pares entre 1 y n.
hints:
  - Un for que parte en 2 y avanza de 2 en 2 recorre solo los pares.
  - text: Necesitas dos variables que partan en 0, un contador y un acumulador, y que se actualicen dentro del ciclo.
    after: 2
tests:
  - in: '10'
    out: |
      Cantidad de pares: 5
      Suma de los pares: 30
  - in: '1'
    out: |
      Cantidad de pares: 0
      Suma de los pares: 0
  - in: '15'
    hidden: true
    out: |
      Cantidad de pares: 7
      Suma de los pares: 56
  - in: '100'
    hidden: true
    out: |
      Cantidad de pares: 50
      Suma de los pares: 2550
  - in: '2'
    hidden: true
    out: |
      Cantidad de pares: 1
      Suma de los pares: 2
---

Lee un número entero positivo `n` y muestra cuántos números pares hay entre 1 y `n` (incluido `n`) y cuánto suman.

Con la entrada `10`:

```output
Cantidad de pares: 5
Suma de los pares: 30
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int cantidad = 0;
    int suma = 0;
    for (int i = 2; i <= n; i += 2) {
        cantidad++;
        suma += i;
    }
    printf("Cantidad de pares: %d\n", cantidad);
    printf("Suma de los pares: %d\n", suma);
    return 0;
}
```

<!-- explicacion -->
El `for` parte en 2 y avanza con `i += 2`, así que solo pasa por los pares y no necesita revisar cada número con `%`. El contador y la suma parten en 0 antes del ciclo; si `n` es 1, el ciclo no da ninguna vuelta y los dos quedan en 0, que es justo lo correcto.

<!-- pasos -->
1. Prepara un contador y una suma en cero.
2. Recorre los pares: parte en el 2 y avanza de dos en dos hasta el número leído.
3. En cada vuelta, cuenta uno más y agrégalo a la suma.
4. Muestra los dos resultados.

<!-- ojo -->
El número leído también cuenta si es par, y puede que no haya ningún par.
