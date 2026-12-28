---
title: Arreglos de una dimensión
minutes: 14
---

Si tienes que guardar las notas de 40 estudiantes, declarar 40 variables (`nota1`, `nota2`...) no es práctico. Un **arreglo** (también llamado vector) es una sola variable que guarda muchos valores del mismo tipo, uno al lado del otro.

```c
float notas[40];
```

Esto reserva espacio para 40 `float`. Cada casilla se identifica con un **índice** entre corchetes.

## Los índices parten en 0

En un arreglo de 5 elementos, los índices van de 0 a 4:

```c run
#include <stdio.h>

int main(void) {
    int dias[5] = {12, 15, 9, 20, 17};

    printf("Primero: %d\n", dias[0]);
    printf("Último: %d\n", dias[4]);

    dias[2] = 10;
    printf("El tercero ahora vale %d\n", dias[2]);
    return 0;
}
```

> [!WARNING]
> `dias[5]` no existe en un arreglo de 5 elementos. C no revisa los límites por su cuenta y leería memoria que no le corresponde. En Bitbloom el compilador agrega esa revisión: si te sales del arreglo, el programa se detiene y te muestra el error.

```pip
idea: Un arreglo de `n` elementos va de la posición 0 a la `n - 1`. La posición `n` ya está afuera.
question: ¿Qué recorrido pasa por todos los elementos de int v[8]?
options:
  - i desde 1 hasta 8
  - i desde 0 hasta 7
  - i desde 0 hasta 8
answer: 1
explain: El primero es v[0] y el último v[7]. Por eso el ciclo se escribe con i < 8.
```

## Recorrer un arreglo

La combinación natural para un arreglo es un `for` cuyo contador sirve de índice:

```c run
#include <stdio.h>

#define N 5

int main(void) {
    int ventas[N] = {120, 85, 230, 40, 150};
    int total = 0;

    for (int i = 0; i < N; i++) {
        total += ventas[i];
    }
    printf("Total vendido: %d\n", total);
    printf("Promedio: %.1f\n", (float)total / N);
    return 0;
}
```

`#define N 5` crea una **constante**: antes de compilar, cada `N` del programa se reemplaza por 5. Así, si el tamaño cambia, lo cambias en un solo lugar.

## Leer datos en un arreglo

```c run
#include <stdio.h>

int main(void) {
    int edades[4];
    printf("Ingresa 4 edades: ");
    for (int i = 0; i < 4; i++) {
        scanf("%d", &edades[i]);
    }
    printf("Al revés: ");
    for (int i = 3; i >= 0; i--) {
        printf("%d ", edades[i]);
    }
    printf("\n");
    return 0;
}
```

## Capacidad y cantidad usada

Muchas veces no sabes cuántos datos vendrán, pero sí el máximo. Se declara el arreglo con la capacidad máxima y se lleva aparte la cantidad realmente usada:

```c
int datos[100];   // capacidad
int n;            // cantidad usada
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    scanf("%d", &datos[i]);
}
```

```pip
idea: La capacidad es cuánto cabe y la cantidad usada es cuánto hay. Los ciclos llegan hasta la cantidad usada.
question: El arreglo tiene capacidad 100 y leíste 3 datos. Si sumas las 100 casillas, ¿qué obtienes?
options:
  - La suma de los 3 datos
  - Cualquier número
  - Un error de compilación
answer: 1
explain: Nadie les dio un valor a las otras 97 casillas, así que contienen lo que haya quedado en la memoria.
```

```quiz
question: En int v[10], ¿cuál es el índice del último elemento?
options:
  - "10"
  - "9"
  - "11"
answer: 1
explain: "Los índices parten en 0, así que en un arreglo de 10 elementos el último es v[9]."
```
