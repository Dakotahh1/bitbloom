---
title: Ahorro con interés compuesto
difficulty: media
minutes: 10
tags:
  - math.h
  - pow
summary: Calcula cuánto crece un ahorro con interés compuesto después de varios años.
hints:
  - Cada año el monto se multiplica por (1 + tasa / 100).
  - text: Después de n años, el monto es capital * (1 + tasa / 100) elevado a n. Para la potencia usa pow, de math.h.
    after: 2
  - text: Los intereses ganados son la diferencia entre el monto final y el capital.
    after: 3
tests:
  - in: 100000 6 10
    out: |
      Monto final: $179084.77
      Intereses ganados: $79084.77
  - in: 500000 3.5 2
    out: |
      Monto final: $535612.50
      Intereses ganados: $35612.50
  - in: 1500 4.2 7
    hidden: true
    out: |
      Monto final: $2000.62
      Intereses ganados: $500.62
  - in: 250000 12 1
    hidden: true
    out: |
      Monto final: $280000.00
      Intereses ganados: $30000.00
  - in: 80000 0 5
    hidden: true
    out: |
      Monto final: $80000.00
      Intereses ganados: $0.00
---

Un banco ofrece un depósito con interés compuesto: cada año, los intereses se suman al monto y al año siguiente también ganan intereses. Después de `n` años, el monto es:

`monto = capital · (1 + tasa / 100) elevado a n`

Lee el capital y la tasa anual en porcentaje (los dos pueden tener decimales) y la cantidad de años (un entero). Muestra el monto final y los intereses ganados, con dos decimales.

Con la entrada `100000 6 10`:

```output
Monto final: $179084.77
Intereses ganados: $79084.77
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double capital, tasa;
    int anios;
    scanf("%lf %lf %d", &capital, &tasa, &anios);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double capital, tasa;
    int anios;
    scanf("%lf %lf %d", &capital, &tasa, &anios);
    double monto = capital * pow(1 + tasa / 100, anios);
    printf("Monto final: $%.2f\n", monto);
    printf("Intereses ganados: $%.2f\n", monto - capital);
    return 0;
}
```

<!-- explicacion -->
`pow(base, exponente)` calcula la potencia de una vez, sin necesidad de repetir la multiplicación año por año. La tasa se divide por 100 porque viene en porcentaje: un 6 % es 0.06. Los intereses no necesitan otra fórmula: son lo que el monto creció respecto del capital.

<!-- pasos -->
1. Lee el capital y la tasa con decimales y la cantidad de años como entero.
2. Convierte la tasa en el número por el que crece el monto cada año.
3. Eleva ese número a la cantidad de años y multiplícalo por el capital.
4. Los intereses son la diferencia entre el monto final y el capital. Muestra los dos valores.

<!-- ojo -->
La tasa viene en porcentaje: 3.5 significa 3.5 de cada 100.
