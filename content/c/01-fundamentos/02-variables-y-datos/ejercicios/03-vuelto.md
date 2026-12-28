---
title: El vuelto en billetes y monedas
difficulty: dificil
minutes: 15
tags:
  - división entera
  - módulo
summary: Calcula el vuelto y cuántos billetes y monedas de cada valor hay que entregar.
hints:
  - Primero calcula el vuelto. Luego, para cada valor de mayor a menor, la cantidad es vuelto / valor.
  - text: Después de cada valor, quédate con lo que falta por pagar usando vuelto % valor (o vuelto = vuelto - cantidad * valor).
    after: 2
tests:
  - in: 2650 10000
    out: |
      Vuelto: 7350
      10000: 0
      5000: 1
      2000: 1
      1000: 0
      500: 0
      100: 3
      50: 1
      10: 0
  - in: 1990 2000
    out: |
      Vuelto: 10
      10000: 0
      5000: 0
      2000: 0
      1000: 0
      500: 0
      100: 0
      50: 0
      10: 1
  - in: 500 500
    hidden: true
    out: |
      Vuelto: 0
      10000: 0
      5000: 0
      2000: 0
      1000: 0
      500: 0
      100: 0
      50: 0
      10: 0
  - in: 12340 30000
    hidden: true
    out: |
      Vuelto: 17660
      10000: 1
      5000: 1
      2000: 1
      1000: 0
      500: 1
      100: 1
      50: 1
      10: 1
---

En una caja se paga en pesos chilenos. Lee el total de la compra y el monto con que paga el cliente (dos enteros, múltiplos de 10, y el pago nunca es menor que el total). Muestra el vuelto y cuántos billetes o monedas de cada valor hay que entregar, de mayor a menor, usando siempre la mayor cantidad posible del valor más alto.

Los valores son 10000, 5000, 2000, 1000, 500, 100, 50 y 10.

Con la entrada `2650 10000`:

```output
Vuelto: 7350
10000: 0
5000: 1
2000: 1
1000: 0
500: 0
100: 3
50: 1
10: 0
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int total, pago;
    scanf("%d %d", &total, &pago);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int total, pago;
    scanf("%d %d", &total, &pago);
    int vuelto = pago - total;
    printf("Vuelto: %d\n", vuelto);

    printf("10000: %d\n", vuelto / 10000);
    vuelto = vuelto % 10000;
    printf("5000: %d\n", vuelto / 5000);
    vuelto = vuelto % 5000;
    printf("2000: %d\n", vuelto / 2000);
    vuelto = vuelto % 2000;
    printf("1000: %d\n", vuelto / 1000);
    vuelto = vuelto % 1000;
    printf("500: %d\n", vuelto / 500);
    vuelto = vuelto % 500;
    printf("100: %d\n", vuelto / 100);
    vuelto = vuelto % 100;
    printf("50: %d\n", vuelto / 50);
    vuelto = vuelto % 50;
    printf("10: %d\n", vuelto / 10);
    return 0;
}
```

<!-- explicacion -->
Para cada valor, la división entera dice cuántas unidades caben y el módulo deja lo que falta por entregar. Repetir ese par de líneas de mayor a menor resuelve el problema completo. Cuando veas ciclos y arreglos, vas a poder escribirlo en pocas líneas, pero la idea es la misma.

<!-- pasos -->
1. Calcula el vuelto: lo que pagó el cliente menos el total de la compra.
2. Empieza por el billete más grande: cuántas veces cabe completo en el vuelto.
3. Quédate con lo que sobra después de entregar esos billetes.
4. Repite lo mismo con cada valor, de mayor a menor, siempre sobre lo que va sobrando.

<!-- ojo -->
Se muestran los ocho valores, también los que no se usan.

<!-- pregunta -->
```quiz
question: Hay que devolver 1300. ¿Qué se entrega?
options:
  - Dos monedas de 500 y tres de 100
  - Un billete de 1000 y tres monedas de 100
  - Trece monedas de 100
answer: 1
explain: "Se usa siempre la mayor cantidad posible del valor más alto: primero el de 1000 y, con lo que sobra, las de 100."
```
