---
title: La cuenta de la luz por tramos
difficulty: dificil
minutes: 12
tags:
  - else if
  - tramos
summary: Calcula una cuenta de luz con un cargo fijo y un precio distinto para cada tramo de consumo.
hints:
  - Separa tres casos según el consumo, con if y else if.
  - text: Cada tramo cobra solo los kWh que caen dentro de él. Si se consumen 180 kWh, los primeros 100 se cobran a $120 y los otros 80 a $150.
    after: 2
  - text: En el último caso se cobran completos los dos primeros tramos (100 kWh a $120 y 150 kWh a $150) y lo que pasa de 250 se cobra a $190.
    after: 3
tests:
  - in: '180'
    out: |
      Consumo: 180 kWh
      Total a pagar: $25000
  - in: '300'
    out: |
      Consumo: 300 kWh
      Total a pagar: $45000
  - in: '80'
    hidden: true
    out: |
      Consumo: 80 kWh
      Total a pagar: $10600
  - in: '0'
    hidden: true
    out: |
      Consumo: 0 kWh
      Total a pagar: $1000
  - in: '250'
    hidden: true
    out: |
      Consumo: 250 kWh
      Total a pagar: $35500
  - in: '101'
    hidden: true
    out: |
      Consumo: 101 kWh
      Total a pagar: $13150
---

Una compañía eléctrica cobra la luz por tramos. Todas las cuentas pagan un cargo fijo de $1000, y además cada kWh se cobra según el tramo en que cae:

| Tramo | Precio por kWh |
| --- | --- |
| los primeros 100 kWh | $120 |
| del 101 al 250 | $150 |
| sobre 250 | $190 |

Por ejemplo, con 180 kWh se cobran 100 a $120 y 80 a $150. Lee el consumo del mes (un entero) y muestra el total a pagar.

Con la entrada `180`:

```output
Consumo: 180 kWh
Total a pagar: $25000
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int kwh;
    scanf("%d", &kwh);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int kwh;
    scanf("%d", &kwh);
    int total = 1000;
    if (kwh <= 100) {
        total += kwh * 120;
    } else if (kwh <= 250) {
        total += 100 * 120 + (kwh - 100) * 150;
    } else {
        total += 100 * 120 + 150 * 150 + (kwh - 250) * 190;
    }
    printf("Consumo: %d kWh\n", kwh);
    printf("Total a pagar: $%d\n", total);
    return 0;
}
```

<!-- explicacion -->
El error típico es cobrar todo el consumo al precio del último tramo. Cada tramo cobra solo su parte: con 180 kWh, los primeros 100 se cobran a $120 y los 80 que sobran a $150. En el último caso, los dos primeros tramos van completos (100 y 150 kWh) y solo el exceso sobre 250 se cobra a $190. El cargo fijo se suma una vez, al comienzo.

<!-- pasos -->
1. Parte con el cargo fijo, que lo pagan todas las cuentas.
2. Decide en qué tramo termina el consumo.
3. Cobra completos los tramos anteriores, cada uno a su precio.
4. Del último tramo cobra solo los kWh que caen en él.
5. Muestra el consumo y el total.

<!-- ojo -->
Cada tramo cobra solo sus propios kWh: llegar al último no cambia el precio de los primeros.
