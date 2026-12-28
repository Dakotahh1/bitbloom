---
title: Tres resultados de una vez
difficulty: media
minutes: 10
tags:
  - punteros
  - varios resultados
summary: Una función calcula el menor, el mayor y el promedio de tres números y los deja en punteros.
hints:
  - La función no devuelve nada con return. Escribe cada resultado en su puntero, por ejemplo *menor = a;
  - text: Para el menor, parte suponiendo que es a y compáralo con b y con c. Lo mismo para el mayor.
    after: 2
tests:
  - in: 4 9 2
    out: |
      Menor: 2
      Mayor: 9
      Promedio: 5.00
  - in: 7 7 7
    out: |
      Menor: 7
      Mayor: 7
      Promedio: 7.00
  - in: -5 10 0
    hidden: true
    out: |
      Menor: -5
      Mayor: 10
      Promedio: 1.67
  - in: 100 3 50
    hidden: true
    out: |
      Menor: 3
      Mayor: 100
      Promedio: 51.00
---

Escribe la función:

```c
void estadisticas(int a, int b, int c, int *menor, int *mayor, float *promedio);
```

que calcula el menor, el mayor y el promedio de `a`, `b` y `c`, y los deja en las variables apuntadas.

En `main`, lee tres enteros y muestra los resultados. El promedio va con dos decimales.

Con la entrada `4 9 2`:

```output
Menor: 2
Mayor: 9
Promedio: 5.00
```

<!-- plantilla -->
```c
#include <stdio.h>

void estadisticas(int a, int b, int c, int *menor, int *mayor, float *promedio) {

}

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void estadisticas(int a, int b, int c, int *menor, int *mayor, float *promedio) {
    *menor = a;
    if (b < *menor) *menor = b;
    if (c < *menor) *menor = c;

    *mayor = a;
    if (b > *mayor) *mayor = b;
    if (c > *mayor) *mayor = c;

    *promedio = (a + b + c) / 3.0f;
}

int main(void) {
    int a, b, c, menor, mayor;
    float promedio;
    scanf("%d %d %d", &a, &b, &c);
    estadisticas(a, b, c, &menor, &mayor, &promedio);
    printf("Menor: %d\n", menor);
    printf("Mayor: %d\n", mayor);
    printf("Promedio: %.2f\n", promedio);
    return 0;
}
```

<!-- explicacion -->
Los tres números se reciben por valor, porque la función solo los lee. Los resultados se reciben por referencia, porque la función tiene que escribirlos. Al dividir por `3.0f` en vez de `3` se evita la división entera.

<!-- pasos -->
1. Supón que el primer número es el menor y déjalo donde indica su puntero. Después compáralo con los otros dos.
2. Haz lo mismo con el mayor.
3. Suma los tres, divide de manera que no se pierdan los decimales y deja el promedio en su lugar.
4. En la función principal, declara las tres variables del resultado y entrega sus direcciones.

<!-- ojo -->
El promedio va con dos decimales, y los números pueden repetirse o ser negativos.
