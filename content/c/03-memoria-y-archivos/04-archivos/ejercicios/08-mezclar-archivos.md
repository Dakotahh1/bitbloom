---
title: Mezclar dos archivos ordenados
difficulty: dificil
minutes: 18
tags:
  - archivos
  - mezcla
summary: Junta dos archivos de números ordenados en un tercero, también ordenado, leyendo de a un número.
hints:
  - Lee el primer número de cada archivo. Guarda también si la lectura funcionó, porque un archivo puede estar vacío o terminarse antes.
  - text: En cada vuelta, escribe el menor de los dos números disponibles y lee el siguiente solo del archivo de donde salió.
    after: 2
  - text: Si uno de los archivos ya se terminó, siempre se escribe el número del otro. La condición queda hay_a && (!hay_b || a <= b).
    after: 3
tests:
  - files:
      a.txt: |
        1
        4
        9
      b.txt: |
        2
        3
        10
    expectedFiles:
      todos.txt: |
        1
        2
        3
        4
        9
        10
    out: |
      Números escritos: 6
  - files:
      a.txt: |
        5
        5
      b.txt: ''
    expectedFiles:
      todos.txt: |
        5
        5
    out: |
      Números escritos: 2
  - files:
      a.txt: |
        -3 0 7 8
      b.txt: |
        -5 -4 0 100
    expectedFiles:
      todos.txt: |
        -5
        -4
        -3
        0
        0
        7
        8
        100
    hidden: true
    out: |
      Números escritos: 8
  - files:
      a.txt: ''
      b.txt: ''
    expectedFiles:
      todos.txt: ''
    out: |
      Números escritos: 0
    hidden: true
---

Los archivos `a.txt` y `b.txt` tienen números enteros ordenados de menor a mayor, separados por espacios o saltos de línea. Cualquiera de los dos puede estar vacío. Escribe en `todos.txt` todos los números de ambos, ordenados, uno por línea, y muestra en la consola cuántos se escribieron.

No cargues los archivos en arreglos: no se sabe cuántos números tienen. Lee de a un número de cada archivo y aprovecha que ya vienen ordenados.

Si `a.txt` contiene `1 4 9` y `b.txt` contiene `2 3 10`, en líneas separadas, `todos.txt` queda con `1 2 3 4 9 10`, uno por línea, y en la consola se muestra:

```output
Números escritos: 6
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    FILE *fa = fopen("a.txt", "r");
    FILE *fb = fopen("b.txt", "r");
    FILE *salida = fopen("todos.txt", "w");
    if (fa == NULL || fb == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }

    fclose(fa);
    fclose(fb);
    fclose(salida);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    FILE *fa = fopen("a.txt", "r");
    FILE *fb = fopen("b.txt", "r");
    FILE *salida = fopen("todos.txt", "w");
    if (fa == NULL || fb == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }
    int a, b;
    int hay_a = fscanf(fa, "%d", &a) == 1;
    int hay_b = fscanf(fb, "%d", &b) == 1;
    int escritos = 0;
    while (hay_a || hay_b) {
        if (hay_a && (!hay_b || a <= b)) {
            fprintf(salida, "%d\n", a);
            hay_a = fscanf(fa, "%d", &a) == 1;
        } else {
            fprintf(salida, "%d\n", b);
            hay_b = fscanf(fb, "%d", &b) == 1;
        }
        escritos++;
    }
    fclose(fa);
    fclose(fb);
    fclose(salida);
    printf("Números escritos: %d\n", escritos);
    return 0;
}
```

<!-- explicacion -->
Cada archivo tiene siempre un número "en la mano", el último que se leyó y todavía no se escribe, y una variable que dice si ese número existe. En cada vuelta se escribe el menor de los disponibles y se repone solo ese. Cuando un archivo se termina, su variable queda en 0 y la condición escribe siempre del otro. En memoria nunca hay más de dos números, sin importar el tamaño de los archivos.

<!-- pasos -->
1. Lee el primer número de cada archivo y anota si lo conseguiste.
2. Escribe en la salida el menor de los dos.
3. Lee otro número, solo del archivo de donde salió ese.
4. Si uno de los archivos se acaba, sigue con lo que queda del otro.
5. Cuenta cada número que escribes y muestra el total al final.

<!-- ojo -->
Cualquiera de los dos archivos puede estar vacío.

<!-- pregunta -->
```quiz
question: Tienes a mano un 4 de a.txt y un 2 de b.txt. ¿Qué haces?
options:
  - Escribes el 4 y lees otro de a.txt
  - Escribes el 2 y lees otro de b.txt
  - Escribes los dos y lees uno de cada archivo
answer: 1
explain: "El 4 tiene que esperar: en b.txt todavía podría venir un 3."
```
