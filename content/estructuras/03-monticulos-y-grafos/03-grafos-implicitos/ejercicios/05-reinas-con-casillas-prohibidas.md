---
title: Reinas con casillas prohibidas
difficulty: media
minutes: 25
tags:
  - vuelta atrás
  - recursión
summary: Cuenta las formas de ubicar n reinas cuando algunas casillas no se pueden usar.
hints:
  - Parte del programa de la lección. Lo único nuevo es saltarse las casillas con
  - text: Cuando completas un tablero y la cuenta todavía es 0, copia columna en primera.
    after: 2
  - text: Al mostrar el tablero, imprime Q donde está la reina y, en el resto, el carácter que trae la entrada.
    after: 3
tests:
  - in: |-
      5
      .#...
      .....
      ..#..
      .....
      ...#.
    out: |
      Soluciones: 6
      Q#...
      ...Q.
      .Q#..
      ....Q
      ..Q#.
  - in: |-
      3
      ...
      ...
      ...
    out: |
      Soluciones: 0
  - in: |-
      1
      .
    out: |
      Soluciones: 1
      Q
  - in: |-
      8
      ......#.
      ........
      ...##...
      ..#.....
      #...#.#.
      #.......
      ........
      .....#..
    hidden: true
    out: |
      Soluciones: 22
      Q.....#.
      ....Q...
      ...##..Q
      ..#..Q..
      #.Q.#.#.
      #.....Q.
      .Q......
      ...Q.#..
  - in: |-
      10
      .......#..
      ...#......
      ..........
      ...#......
      ........#.
      ........#.
      ....#.....
      ..........
      ##.....##.
      .#........
    hidden: true
    out: |
      Soluciones: 218
      Q......#..
      ..Q#......
      .....Q....
      ...#...Q..
      ........#Q
      ....Q...#.
      ....#...Q.
      .Q........
      ##.Q...##.
      .#....Q...
---

Hay que ubicar `n` reinas en un tablero de `n` por `n`, con `n` hasta 10, sin que ninguna ataque a otra, pero algunas casillas están prohibidas (`#`) y no pueden tener una reina. Una casilla prohibida no bloquea los ataques: una reina ataca a través de ella.

Muestra cuántas formas hay. Si hay al menos una, muestra también la primera que encuentra una vuelta atrás que ubica una reina por fila, de arriba hacia abajo, probando las columnas de izquierda a derecha. Las reinas se muestran con `Q`.

Con la entrada:

```
5
.#...
.....
..#..
.....
...#.
```

La salida es:

```output
Soluciones: 6
Q#...
...Q.
.Q#..
....Q
..Q#.
```

<!-- plantilla -->
```c
#include <stdio.h>

int n;
char tablero[10][12];
int columna[10];
int usadaCol[10], usadaSuma[20], usadaResta[20];
int soluciones;
int primera[10];

void colocar(int f) {
}

int main(void) {
    scanf("%d", &n);
    for (int f = 0; f < n; f++) {
        scanf("%11s", tablero[f]);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int n;
char tablero[10][12];
int columna[10];
int usadaCol[10], usadaSuma[20], usadaResta[20];
int soluciones;
int primera[10];

void colocar(int f) {
    if (f == n) {
        if (soluciones == 0) {
            for (int i = 0; i < n; i++) {
                primera[i] = columna[i];
            }
        }
        soluciones++;
        return;
    }
    for (int c = 0; c < n; c++) {
        if (tablero[f][c] == '#' || usadaCol[c] || usadaSuma[f + c] || usadaResta[f - c + n]) {
            continue;
        }
        columna[f] = c;
        usadaCol[c] = 1;
        usadaSuma[f + c] = 1;
        usadaResta[f - c + n] = 1;
        colocar(f + 1);
        usadaCol[c] = 0;
        usadaSuma[f + c] = 0;
        usadaResta[f - c + n] = 0;
    }
}

int main(void) {
    scanf("%d", &n);
    for (int f = 0; f < n; f++) {
        scanf("%11s", tablero[f]);
    }
    colocar(0);
    printf("Soluciones: %d\n", soluciones);
    if (soluciones > 0) {
        for (int f = 0; f < n; f++) {
            for (int c = 0; c < n; c++) {
                if (primera[f] == c) {
                    printf("Q");
                } else {
                    printf("%c", tablero[f][c]);
                }
            }
            printf("\n");
        }
    }
    return 0;
}
```

<!-- explicacion -->
Las casillas prohibidas solo agregan una condición a las opciones de cada fila, y todo lo demás es la vuelta atrás de la lección. Como cada fila prueba sus columnas de izquierda a derecha, las soluciones aparecen en un orden fijo, y la primera siempre es la misma.

Sin las casillas prohibidas, la primera solución con 5 reinas tendría una reina en la fila 4, columna 3, pero esa casilla está prohibida en el ejemplo, así que la primera solución cambia.

<!-- pasos -->
1. Parte de la función de la lección, que ubica una reina por fila.
2. Agrega un motivo más para descartar una columna: que la casilla esté prohibida.
3. Cuando ya ubicaste todas las filas, cuenta una solución. Si es la primera, guarda sus columnas.
4. Al volver de cada llamada, desmarca lo que habías marcado.
5. Al final muestra la cantidad y, si hay alguna, el tablero de la primera.

<!-- ojo -->
En el tablero que se muestra, las casillas prohibidas se siguen viendo.
