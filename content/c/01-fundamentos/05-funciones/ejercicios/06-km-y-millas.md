---
title: Kilómetros y millas
difficulty: facil
minutes: 8
tags:
  - funciones
  - double
summary: Escribe dos funciones de conversión y elige cuál usar según la unidad que se lee.
hints:
  - Una milla son 1.609344 km. Para pasar de millas a km se multiplica; para el otro lado, se divide.
  - text: Lee la unidad con " %c" y el valor con %lf. Después, decide con if qué función llamar.
    after: 2
tests:
  - in: K 10
    out: |
      10.00 km = 6.21 millas
  - in: M 26.2
    out: |
      26.20 millas = 42.16 km
  - in: M 1
    hidden: true
    out: |
      1.00 millas = 1.61 km
  - in: K 21.1
    hidden: true
    out: |
      21.10 km = 13.11 millas
  - in: X 5
    hidden: true
    out: |
      Unidad desconocida
---

Escribe dos funciones:

- `double km_a_millas(double km)`
- `double millas_a_km(double millas)`

Una milla equivale a 1.609344 km. En `main`, lee una unidad (`K` para kilómetros o `M` para millas) y una distancia, y muestra la conversión con dos decimales. Si la unidad es otra letra, muestra `Unidad desconocida`.

Con la entrada `K 10`:

```output
10.00 km = 6.21 millas
```

Con la entrada `M 26.2`:

```output
26.20 millas = 42.16 km
```

<!-- plantilla -->
```c
#include <stdio.h>

double km_a_millas(double km) {

}

double millas_a_km(double millas) {

}

int main(void) {
    char unidad;
    double valor;
    scanf(" %c %lf", &unidad, &valor);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

double km_a_millas(double km) {
    return km / 1.609344;
}

double millas_a_km(double millas) {
    return millas * 1.609344;
}

int main(void) {
    char unidad;
    double valor;
    scanf(" %c %lf", &unidad, &valor);
    if (unidad == 'K') {
        printf("%.2f km = %.2f millas\n", valor, km_a_millas(valor));
    } else if (unidad == 'M') {
        printf("%.2f millas = %.2f km\n", valor, millas_a_km(valor));
    } else {
        printf("Unidad desconocida\n");
    }
    return 0;
}
```

<!-- explicacion -->
Cada función guarda una sola fórmula, así que el factor 1.609344 no queda repetido por el programa y un error en él se corrige en un único lugar. Las llamadas pueden ir directo dentro de `printf`: el valor que devuelve la función se usa como cualquier otro número.

<!-- pasos -->
1. Escribe las dos funciones: una divide por lo que mide una milla y la otra multiplica.
2. Lee la letra de la unidad y la distancia.
3. Según la letra, llama a la función que corresponde y muestra las dos medidas con dos decimales.
4. Si la letra no es ninguna de las dos, avisa.

<!-- ojo -->
La letra dice en qué unidad viene el dato, no a cuál quieres llegar.

<!-- pregunta -->
```quiz
question: La entrada es M 10. ¿Qué cuenta hace el programa?
options:
  - "10 · 1.609344"
  - "10 / 1.609344"
answer: 0
explain: Son 10 millas, y una milla es más larga que un kilómetro. Por eso en kilómetros tiene que salir un número mayor.
```
