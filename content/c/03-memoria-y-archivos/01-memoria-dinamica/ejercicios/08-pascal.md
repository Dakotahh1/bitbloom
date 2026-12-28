---
title: El triángulo de Pascal a la medida
difficulty: dificil
minutes: 18
tags:
  - malloc
  - matriz dinámica
summary: Construye el triángulo de Pascal en memoria dinámica, con cada fila del largo justo.
hints:
  - Pide primero un arreglo de punteros, uno por fila, con malloc(filas * sizeof(int *)). Después, para la fila i pide i + 1 enteros.
  - text: Cada fila empieza y termina en 1. Los del medio son la suma de los dos que están arriba, t[i - 1][j - 1] + t[i - 1][j].
    after: 2
  - text: Para liberar, primero cada fila y al final el arreglo de punteros. Al revés perderías las direcciones de las filas.
    after: 3
tests:
  - in: '4'
    out: |
      1
      1 1
      1 2 1
      1 3 3 1
      Enteros reservados: 10
  - in: '1'
    out: |
      1
      Enteros reservados: 1
  - in: '6'
    hidden: true
    out: |
      1
      1 1
      1 2 1
      1 3 3 1
      1 4 6 4 1
      1 5 10 10 5 1
      Enteros reservados: 21
  - in: '10'
    hidden: true
    out: |
      1
      1 1
      1 2 1
      1 3 3 1
      1 4 6 4 1
      1 5 10 10 5 1
      1 6 15 20 15 6 1
      1 7 21 35 35 21 7 1
      1 8 28 56 70 56 28 8 1
      1 9 36 84 126 126 84 36 9 1
      Enteros reservados: 55
  - in: '2'
    hidden: true
    out: |
      1
      1 1
      Enteros reservados: 3
---

En el triángulo de Pascal, cada fila empieza y termina en 1, y cada número del medio es la suma de los dos que tiene encima. La fila `i` (contando desde 0) tiene `i + 1` números, así que una matriz rectangular desperdiciaría casi la mitad del espacio.

Escribe la función `int **pascal(int filas)`, que reserva un arreglo de filas y, para cada una, solo los enteros que necesita, y devuelve el triángulo completo. Escribe también `void liberar(int **t, int filas)`.

Lee la cantidad de filas (entre 1 y 20), muestra el triángulo y cuántos enteros se reservaron en total.

Con la entrada `4`:

```output
1
1 1
1 2 1
1 3 3 1
Enteros reservados: 10
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int **pascal(int filas) {

}

void liberar(int **t, int filas) {

}

int main(void) {
    int filas;
    scanf("%d", &filas);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

void liberar(int **t, int filas) {
    for (int i = 0; i < filas; i++) {
        free(t[i]);
    }
    free(t);
}

int **pascal(int filas) {
    int **t = malloc(filas * sizeof(int *));
    if (t == NULL) {
        return NULL;
    }
    for (int i = 0; i < filas; i++) {
        t[i] = malloc((i + 1) * sizeof(int));
        if (t[i] == NULL) {
            liberar(t, i);
            return NULL;
        }
        t[i][0] = 1;
        t[i][i] = 1;
        for (int j = 1; j < i; j++) {
            t[i][j] = t[i - 1][j - 1] + t[i - 1][j];
        }
    }
    return t;
}

int main(void) {
    int filas;
    scanf("%d", &filas);
    int **t = pascal(filas);
    if (t == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    int reservados = 0;
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j <= i; j++) {
            if (j > 0) {
                printf(" ");
            }
            printf("%d", t[i][j]);
        }
        printf("\n");
        reservados += i + 1;
    }
    printf("Enteros reservados: %d\n", reservados);
    liberar(t, filas);
    return 0;
}
```

<!-- explicacion -->
`t` es un arreglo de punteros, y cada puntero apunta a una fila pedida por separado, con su propio largo. Igual se puede escribir `t[i][j]`: `t[i]` entrega la dirección de la fila y `[j]` el elemento dentro de ella. Si alguna fila no se puede reservar, `liberar(t, i)` devuelve las `i` filas que ya existían antes de rendirse. Al final, cada fila se libera antes que el arreglo que guarda sus direcciones.

<!-- pasos -->
1. Pide el arreglo de filas.
2. Para cada una, pide solo los enteros que tiene: uno más que la anterior.
3. Pon un 1 al principio y otro al final.
4. Llena los del medio sumando los dos que están encima, en la fila anterior.
5. Muestra el triángulo, suma cuántos enteros reservaste y libera todo.

<!-- ojo -->
En la primera fila, el 1 del principio y el del final son el mismo.

<!-- pregunta -->
```quiz
question: Una fila es 1 3 3 1. ¿Cuál es la siguiente?
options:
  - "1 4 4 1"
  - "1 4 6 4 1"
  - "1 3 6 3 1"
answer: 1
explain: "Cada número del medio suma los dos de encima: 1 y 3, 3 y 3, 3 y 1. Y cada fila tiene un número más que la anterior."
```
