---
title: ¿Qué fecha va primero?
difficulty: facil
minutes: 8
tags:
  - struct
  - funciones
summary: Define un struct para las fechas y una función que diga cuál de dos fechas es anterior.
hints:
  - Compara primero los años. Solo si son iguales importan los meses, y solo si también son iguales importan los días.
  - text: La función puede devolver -1 si la primera fecha es anterior, 1 si es posterior y 0 si son iguales.
    after: 2
tests:
  - in: |-
      15 3 2024
      2 7 2024
    out: |
      15/3/2024 es antes que 2/7/2024
  - in: |-
      1 1 2025
      31 12 2024
    out: |
      1/1/2025 es después que 31/12/2024
  - in: |-
      5 5 2020
      5 5 2020
    hidden: true
    out: |
      Las fechas son iguales
  - in: |-
      30 4 2023
      1 5 2023
    hidden: true
    out: |
      30/4/2023 es antes que 1/5/2023
  - in: |-
      1 2 2023
      28 1 2023
    hidden: true
    out: |
      1/2/2023 es después que 28/1/2023
---

Define el tipo `Fecha`, con los campos `dia`, `mes` y `anio`, y escribe la función `int comparar_fechas(Fecha x, Fecha y)`, que devuelve -1 si `x` es anterior a `y`, 1 si es posterior y 0 si son la misma fecha.

Lee dos fechas (día, mes y año) y muestra cuál va primero.

Con la entrada:

```
15 3 2024
2 7 2024
```

La salida es:

```output
15/3/2024 es antes que 2/7/2024
```

Si la primera es posterior, la frase es `1/1/2025 es después que 31/12/2024`. Si son iguales, muestra `Las fechas son iguales`.

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    int dia;
    int mes;
    int anio;
} Fecha;

int comparar_fechas(Fecha x, Fecha y) {

}

int main(void) {
    Fecha a, b;
    scanf("%d %d %d", &a.dia, &a.mes, &a.anio);
    scanf("%d %d %d", &b.dia, &b.mes, &b.anio);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    int dia;
    int mes;
    int anio;
} Fecha;

int comparar_fechas(Fecha x, Fecha y) {
    if (x.anio != y.anio) {
        if (x.anio < y.anio) {
            return -1;
        }
        return 1;
    }
    if (x.mes != y.mes) {
        if (x.mes < y.mes) {
            return -1;
        }
        return 1;
    }
    if (x.dia != y.dia) {
        if (x.dia < y.dia) {
            return -1;
        }
        return 1;
    }
    return 0;
}

int main(void) {
    Fecha a, b;
    scanf("%d %d %d", &a.dia, &a.mes, &a.anio);
    scanf("%d %d %d", &b.dia, &b.mes, &b.anio);
    int resultado = comparar_fechas(a, b);
    if (resultado < 0) {
        printf("%d/%d/%d es antes que %d/%d/%d\n", a.dia, a.mes, a.anio, b.dia, b.mes, b.anio);
    } else if (resultado > 0) {
        printf("%d/%d/%d es después que %d/%d/%d\n", a.dia, a.mes, a.anio, b.dia, b.mes, b.anio);
    } else {
        printf("Las fechas son iguales\n");
    }
    return 0;
}
```

<!-- explicacion -->
Agrupar día, mes y año en un `Fecha` permite pasar una fecha completa a la función como un solo argumento. La comparación sigue el orden de importancia de los campos: el año decide todo cuando es distinto, y el mes y el día solo desempatan. Devolver -1, 0 o 1 es una convención muy usada, la misma que vas a ver con `qsort`.

<!-- pasos -->
1. Compara primero los años: si son distintos, ya tienes la respuesta.
2. Si son iguales, compara los meses.
3. Si también son iguales, compara los días.
4. Si nada fue distinto, es la misma fecha.
5. En la función principal, usa el número devuelto para elegir qué frase mostrar.

<!-- ojo -->
El día solo importa cuando el año y el mes son iguales. Y la primera fecha leída se muestra siempre primero.
