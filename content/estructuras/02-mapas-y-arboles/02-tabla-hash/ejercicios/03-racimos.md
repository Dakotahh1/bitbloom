---
title: Racimos
difficulty: media
minutes: 20
tags:
  - hash
  - sondeo lineal
summary: Inserta enteros con sondeo lineal y mide los pasos y el racimo más largo que se forma.
hints:
  - La casilla de x es x % capacidad. Cada inserción revisa casillas hasta una vacía, y cada casilla revisada cuenta como un paso.
  - text: Un racimo puede dar la vuelta, como uno que ocupa las casillas 6, 0 y 1 de una tabla de 7. Parte el recorrido justo después de una casilla vacía y da una vuelta completa.
    after: 2
  - text: Durante esa vuelta, lleva el largo del racimo actual, que vuelve a 0 en cada casilla vacía, y guarda el mayor.
    after: 3
tests:
  - in: |-
      11 7
      22 5 33 16 44 27 9
    out: |
      Tabla: 22 33 44 . . 5 16 27 . 9 .
      Pasos: 13
      Racimo mas largo: 3
  - in: |-
      7 4
      6 13 20 0
    out: |
      Tabla: 13 20 0 . . . 6
      Pasos: 9
      Racimo mas largo: 4
  - in: |-
      10 1
      7
    hidden: true
    out: |
      Tabla: . . . . . . . 7 . .
      Pasos: 1
      Racimo mas largo: 1
  - in: |-
      13 9
      1 14 27 40 2 15 28 3 50
    hidden: true
    out: |
      Tabla: . 1 14 27 40 2 15 28 3 . . 50 .
      Pasos: 32
      Racimo mas largo: 8
  - in: |-
      17 8
      16 33 50 0 17 5 22 39
    hidden: true
    out: |
      Tabla: 33 50 0 17 . 5 22 39 . . . . . . . . 16
      Pasos: 19
      Racimo mas largo: 5
---

Una tabla de enteros usa sondeo lineal, y la casilla de `x` es `x % capacidad`. La entrada trae la capacidad, la cantidad `n` de claves y las `n` claves. Las claves son distintas y no negativas, y hay menos claves que casillas.

Inserta las claves en orden y muestra:

- La tabla final, casilla por casilla, con un punto en las vacías.
- Cuántos **pasos** se dieron en total: cada inserción cuenta las casillas que revisó, incluida la vacía donde quedó.
- El largo del **racimo** más largo: la mayor cantidad de casillas ocupadas seguidas. Un racimo puede dar la vuelta del final al inicio de la tabla.

Con la entrada:

```
11 7
22 5 33 16 44 27 9
```

La salida es:

```output
Tabla: 22 33 44 . . 5 16 27 . 9 .
Pasos: 13
Racimo mas largo: 3
```

`22`, `33` y `44` caen en la casilla 0, y cada una avanza hasta la siguiente libre. Lo mismo pasa con `5`, `16` y `27`, que caen en la 5.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

#define VACIA -1

int main(void) {
    int capacidad, n;
    scanf("%d %d", &capacidad, &n);
    int *tabla = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        tabla[i] = VACIA;
    }

    for (int k = 0; k < n; k++) {
        int x;
        scanf("%d", &x);
    }

    printf("Tabla:");
    for (int i = 0; i < capacidad; i++) {
        if (tabla[i] == VACIA) {
            printf(" .");
        } else {
            printf(" %d", tabla[i]);
        }
    }
    printf("\n");

    free(tabla);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

#define VACIA -1

int main(void) {
    int capacidad, n;
    scanf("%d %d", &capacidad, &n);
    int *tabla = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        tabla[i] = VACIA;
    }

    int pasos = 0;
    for (int k = 0; k < n; k++) {
        int x;
        scanf("%d", &x);
        int i = x % capacidad;
        pasos++;
        while (tabla[i] != VACIA) {
            i = (i + 1) % capacidad;
            pasos++;
        }
        tabla[i] = x;
    }

    printf("Tabla:");
    for (int i = 0; i < capacidad; i++) {
        if (tabla[i] == VACIA) {
            printf(" .");
        } else {
            printf(" %d", tabla[i]);
        }
    }
    printf("\n");

    /* Se parte después de una casilla vacía: así ningún racimo queda cortado. */
    int vacia = 0;
    while (tabla[vacia] != VACIA) {
        vacia++;
    }
    int actual = 0, mayor = 0;
    for (int k = 1; k <= capacidad; k++) {
        int i = (vacia + k) % capacidad;
        if (tabla[i] == VACIA) {
            actual = 0;
        } else {
            actual++;
            if (actual > mayor) {
                mayor = actual;
            }
        }
    }

    printf("Pasos: %d\n", pasos);
    printf("Racimo mas largo: %d\n", mayor);
    free(tabla);
    return 0;
}
```

<!-- explicacion -->
Los racimos son el punto débil del sondeo lineal: una clave que cae en cualquier casilla de un racimo termina al final de él y lo alarga, así que los racimos grandes crecen más rápido que los chicos.

Para medirlos sin cortar uno que da la vuelta, el recorrido parte justo después de una casilla vacía, que siempre existe porque hay menos claves que casillas, y da una vuelta completa. Partir en la casilla 0 contaría como dos racimos uno que ocupa el final y el inicio de la tabla.

<!-- pasos -->
1. Para cada clave, parte en su casilla y avanza hasta una vacía. Cuenta cada casilla que miras.
2. Muestra la tabla, con un punto en las vacías.
3. Para el racimo, cuenta casillas ocupadas seguidas. Cada vez que aparece una vacía, la cuenta vuelve a cero.
4. Haz ese recorrido partiendo justo después de una casilla vacía, para no cortar ningún racimo.
5. Quédate con la cuenta más alta.

<!-- ojo -->
La última casilla y la primera son vecinas: un racimo puede estar en las dos puntas.
