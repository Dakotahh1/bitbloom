---
title: Tarifa del pasaje
difficulty: facil
minutes: 6
tags:
  - if
  - else if
summary: Según la edad, muestra qué tarifa paga un pasajero.
hints:
  - Revisa primero un extremo (menor de 12) y después el otro (65 o más). Lo que queda es la tarifa general.
tests:
  - in: '8'
    out: |
      Tarifa infantil: 300
  - in: '30'
    out: |
      Tarifa general: 800
  - in: '70'
    hidden: true
    out: |
      Tarifa adulto mayor: 400
  - in: '12'
    hidden: true
    out: |
      Tarifa general: 800
  - in: '65'
    hidden: true
    out: |
      Tarifa adulto mayor: 400
---

Una empresa de buses cobra según la edad del pasajero:

- Menores de 12 años: tarifa infantil de 300 pesos.
- Desde los 65 años: tarifa adulto mayor de 400 pesos.
- El resto paga la tarifa general de 800 pesos.

Lee la edad (un entero) y muestra la tarifa.

Con la entrada `8`:

```output
Tarifa infantil: 300
```

Con la entrada `30`:

```output
Tarifa general: 800
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int edad;
    scanf("%d", &edad);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int edad;
    scanf("%d", &edad);

    if (edad < 12) {
        printf("Tarifa infantil: 300\n");
    } else if (edad >= 65) {
        printf("Tarifa adulto mayor: 400\n");
    } else {
        printf("Tarifa general: 800\n");
    }
    return 0;
}
```

<!-- explicacion -->
Se revisan los dos casos especiales y el `else` final atrapa todo lo demás. Ojo con los bordes: a los 12 años ya se paga tarifa general (por eso es `< 12`) y a los 65 ya corresponde adulto mayor (por eso es `>= 65`).

<!-- pasos -->
1. Lee la edad.
2. Pregunta primero si es menor de 12 y muestra la tarifa infantil.
3. Si no lo es, pregunta si alcanza la edad de la tarifa de adulto mayor.
4. Todos los demás pagan la tarifa general.

<!-- ojo -->
Fíjate en los bordes: qué paga quien tiene justo 12 años y quien tiene justo 65.

<!-- pregunta -->
```quiz
question: Una persona cumple hoy 65 años. ¿Cuánto paga?
options:
  - "800, la tarifa general"
  - "400, la de adulto mayor"
answer: 1
explain: Dice «desde los 65», así que los 65 ya cuentan. En cambio, «menores de 12» deja fuera a quien tiene 12 justos.
```
