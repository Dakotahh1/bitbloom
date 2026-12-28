---
title: Una tabla en un archivo
difficulty: facil
minutes: 8
tags:
  - archivos
  - fprintf
summary: Escribe la tabla de multiplicar de un número en un archivo de texto.
hints:
  - Abre tabla.txt en modo "w", que crea el archivo o lo vacía si ya existía.
  - text: fprintf funciona igual que printf, pero recibe primero el archivo donde escribir.
    after: 2
tests:
  - in: '7'
    expectedFiles:
      tabla.txt: |
        7 x 1 = 7
        7 x 2 = 14
        7 x 3 = 21
        7 x 4 = 28
        7 x 5 = 35
        7 x 6 = 42
        7 x 7 = 49
        7 x 8 = 56
        7 x 9 = 63
        7 x 10 = 70
    out: |
      Tabla del 7 guardada en tabla.txt
  - in: '12'
    expectedFiles:
      tabla.txt: |
        12 x 1 = 12
        12 x 2 = 24
        12 x 3 = 36
        12 x 4 = 48
        12 x 5 = 60
        12 x 6 = 72
        12 x 7 = 84
        12 x 8 = 96
        12 x 9 = 108
        12 x 10 = 120
    out: |
      Tabla del 12 guardada en tabla.txt
    hidden: true
---

Lee un número y escribe su tabla de multiplicar, del 1 al 10, en el archivo `tabla.txt`. En la consola, solo avisa dónde quedó.

Con la entrada `7`, el archivo `tabla.txt` empieza así:

```
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
```

y sigue hasta `7 x 10 = 70`. En la consola se muestra:

```output
Tabla del 7 guardada en tabla.txt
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
    FILE *salida = fopen("tabla.txt", "w");
    if (salida == NULL) {
        printf("Error al crear el archivo\n");
        return 1;
    }
    for (int i = 1; i <= 10; i++) {
        fprintf(salida, "%d x %d = %d\n", n, i, n * i);
    }
    fclose(salida);
    printf("Tabla del %d guardada en tabla.txt\n", n);
    return 0;
}
```

<!-- explicacion -->
Es el mismo ciclo de una tabla de multiplicar, con `fprintf` en vez de `printf`. El modo `"w"` crea el archivo, y si ya existía lo vacía antes de escribir. `fclose` asegura que todo lo escrito quede guardado de verdad: hasta ese momento, parte del texto puede seguir esperando en memoria.

<!-- pasos -->
1. Lee el número.
2. Abre el archivo para escribir y revisa que haya resultado.
3. Repite del 1 al 10, escribiendo en cada vuelta una línea de la tabla.
4. Cierra el archivo y muestra el aviso en la consola.

<!-- ojo -->
La tabla va en el archivo. En la consola sale solo el aviso.

<!-- pregunta -->
```quiz
question: La entrada es 3. ¿Cuál es la última línea de tabla.txt?
options:
  - "10 x 3 = 30"
  - "3 x 10 = 30"
  - Tabla del 3 guardada en tabla.txt
answer: 1
explain: Primero va el número leído y después el del 1 al 10. El aviso va a la consola.
```
