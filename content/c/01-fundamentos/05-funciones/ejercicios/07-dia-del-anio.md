---
title: El día del año
difficulty: media
minutes: 12
tags:
  - funciones
  - bisiestos
summary: Calcula qué número de día del año es una fecha, apoyándote en funciones pequeñas.
hints:
  - Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400.
  - text: dias_del_mes devuelve 30 para abril, junio, septiembre y noviembre, 28 o 29 para febrero según el año, y 31 para el resto.
    after: 2
  - text: El día del año es la suma de los días de todos los meses anteriores, más el día de la fecha. Usa un for que vaya del mes 1 al mes anterior.
    after: 3
tests:
  - in: 28 2 2024
    out: |
      Día del año: 59
  - in: 31 12 2023
    out: |
      Día del año: 365
  - in: 31 12 2024
    hidden: true
    out: |
      Día del año: 366
  - in: 1 3 2024
    hidden: true
    out: |
      Día del año: 61
  - in: 1 3 2023
    hidden: true
    out: |
      Día del año: 60
  - in: 1 1 2000
    hidden: true
    out: |
      Día del año: 1
  - in: 15 7 1900
    hidden: true
    out: |
      Día del año: 196
---

Escribe estas dos funciones:

- `int es_bisiesto(int anio)`, que devuelve 1 si el año es bisiesto y 0 si no. Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400.
- `int dias_del_mes(int mes, int anio)`, que devuelve cuántos días tiene ese mes en ese año.

En `main`, lee una fecha válida (día, mes y año) y muestra qué número de día del año es. El 1 de enero es el día 1.

Con la entrada `28 2 2024`:

```output
Día del año: 59
```

<!-- plantilla -->
```c
#include <stdio.h>

int es_bisiesto(int anio) {

}

int dias_del_mes(int mes, int anio) {

}

int main(void) {
    int dia, mes, anio;
    scanf("%d %d %d", &dia, &mes, &anio);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int es_bisiesto(int anio) {
    return (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
}

int dias_del_mes(int mes, int anio) {
    if (mes == 2) {
        if (es_bisiesto(anio)) {
            return 29;
        }
        return 28;
    }
    if (mes == 4 || mes == 6 || mes == 9 || mes == 11) {
        return 30;
    }
    return 31;
}

int main(void) {
    int dia, mes, anio;
    scanf("%d %d %d", &dia, &mes, &anio);
    int total = dia;
    for (int m = 1; m < mes; m++) {
        total += dias_del_mes(m, anio);
    }
    printf("Día del año: %d\n", total);
    return 0;
}
```

<!-- explicacion -->
`es_bisiesto` devuelve directamente el resultado de la condición, que en C ya es 1 o 0. `dias_del_mes` la usa para febrero, y `main` usa `dias_del_mes` para sumar los meses completos anteriores a la fecha. Cada función se puede probar por separado, y el ciclo de `main` queda corto porque el detalle de los meses vive en otro lado.

<!-- pasos -->
1. Escribe la función que dice si un año es bisiesto.
2. Úsala en la que entrega los días de un mes, porque febrero depende del año.
3. Parte con el día de la fecha y súmale los días de todos los meses anteriores.
4. Muestra el total.

<!-- ojo -->
Se suman solo los meses que ya terminaron: el mes de la fecha no entra completo.
