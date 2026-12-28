---
title: Pirámide de asteriscos
difficulty: dificil
minutes: 15
tags:
  - ciclos anidados
summary: Dibuja una pirámide centrada de n pisos con asteriscos.
hints:
  - Cada fila tiene dos partes, espacios y asteriscos. Escribe en papel cuántos de cada uno lleva la fila 1, la 2 y la 3 cuando n vale 4.
  - text: En la fila f hay n - f espacios y 2 * f - 1 asteriscos.
    after: 2
tests:
  - in: '4'
    out: |2
         *
        ***
       *****
      *******
  - in: '1'
    out: |
      *
  - in: '6'
    hidden: true
    out: |2
           *
          ***
         *****
        *******
       *********
      ***********
---

Lee un entero `n` (entre 1 y 20) y dibuja una pirámide de `n` pisos. Cada piso está centrado con espacios a la izquierda, y no hay espacios después del último asterisco de cada fila.

Con la entrada `4`:

```output
   *
  ***
 *****
*******
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    for (int f = 1; f <= n; f++) {
        for (int e = 1; e <= n - f; e++) {
            printf(" ");
        }
        for (int a = 1; a <= 2 * f - 1; a++) {
            printf("*");
        }
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
La clave es encontrar la relación entre el número de fila y lo que se dibuja en ella. En la fila `f` hay `n - f` espacios y `2 * f - 1` asteriscos. Con eso, cada fila son dos ciclos seguidos dentro del ciclo de las filas.

<!-- pasos -->
1. Repite una vez por piso, de arriba hacia abajo.
2. En cada piso muestra primero los espacios: uno por cada piso que falta para llegar a la base.
3. Después muestra los asteriscos: uno en el primer piso y dos más en cada uno que sigue.
4. Termina el piso con un salto de línea.

<!-- ojo -->
Los espacios van solo a la izquierda: después del último asterisco no hay nada.

<!-- pregunta -->
```quiz
question: Si n es 5, ¿qué lleva el tercer piso?
options:
  - "2 espacios y 5 asteriscos"
  - "3 espacios y 3 asteriscos"
  - "2 espacios y 6 asteriscos"
answer: 0
explain: "Faltan dos pisos para la base, así que van dos espacios. Y cada piso lleva dos asteriscos más que el de arriba: 1, 3, 5."
```
