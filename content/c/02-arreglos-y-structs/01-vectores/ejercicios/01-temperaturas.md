---
title: Semana de temperaturas
difficulty: facil
minutes: 8
tags:
  - arreglos
  - promedio
summary: Lee las temperaturas de una semana, calcula el promedio y cuenta los días sobre él.
hints:
  - Necesitas recorrer el arreglo dos veces. La primera para calcular el promedio y la segunda para contar los días que lo superan.
tests:
  - in: 14 18 21 17 12 25 19
    out: |
      Promedio: 18.0
      Días sobre el promedio: 3
  - in: 10 10 10 10 10 10 10
    out: |
      Promedio: 10.0
      Días sobre el promedio: 0
  - in: -2 0 3 1 -4 5 2
    hidden: true
    out: |
      Promedio: 0.7
      Días sobre el promedio: 4
  - in: 30 31 29 33 35 28 30
    hidden: true
    out: |
      Promedio: 30.9
      Días sobre el promedio: 3
---

Lee las temperaturas máximas de los 7 días de una semana (enteros) y guárdalas en un arreglo. Muestra el promedio con un decimal y cuántos días tuvieron una temperatura mayor que el promedio.

Con la entrada `14 18 21 17 12 25 19`:

```output
Promedio: 18.0
Días sobre el promedio: 3
```

<!-- plantilla -->
```c
#include <stdio.h>

#define DIAS 7

int main(void) {
    int temp[DIAS];

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

#define DIAS 7

int main(void) {
    int temp[DIAS];
    int suma = 0;
    for (int i = 0; i < DIAS; i++) {
        scanf("%d", &temp[i]);
        suma += temp[i];
    }

    float promedio = (float)suma / DIAS;
    int sobre = 0;
    for (int i = 0; i < DIAS; i++) {
        if (temp[i] > promedio) {
            sobre++;
        }
    }

    printf("Promedio: %.1f\n", promedio);
    printf("Días sobre el promedio: %d\n", sobre);
    return 0;
}
```

<!-- explicacion -->
Este problema muestra para qué sirve guardar los datos: el promedio solo se conoce después de leerlos todos, y recién ahí se puede comparar cada día con él. Sin el arreglo, habría que pedirle los datos dos veces al usuario.

<!-- pasos -->
1. Lee los siete valores, guárdalos en el arreglo y ve sumándolos.
2. Calcula el promedio con decimales.
3. Recorre el arreglo otra vez y cuenta los que superan el promedio.
4. Muestra los dos resultados.

<!-- ojo -->
Pide los días con una temperatura mayor que el promedio, no los que la igualan.
