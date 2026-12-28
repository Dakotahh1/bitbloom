---
title: Sudoku
difficulty: dificil
minutes: 35
tags:
  - vuelta atrás
  - recursión
summary: Resuelve un sudoku con vuelta atrás.
hints:
  - sePuede(f, c, d) revisa que d no esté en la fila f, en la columna c ni en la caja de la casilla. La caja empieza en la fila f / 3 * 3 y la columna c / 3 * 3.
  - text: Numera las casillas de 0 a 80, con la casilla k en la fila k / 9 y la columna k % 9. resolver(k) avanza k hasta la primera casilla vacía, y si llega a 81, la grilla está completa.
    after: 2
  - text: Para cada dígito que se pueda, escríbelo y llama a resolver(k + 1). Si retorna 1, retorna 1 también. Si ningún dígito sirve, vuelve a poner el punto y retorna 0.
    after: 3
tests:
  - in: |-
      16.79...2
      .2..3....
      7......3.
      ..6..7..5
      37..2....
      9.....38.
      ....73.5.
      89.....7.
      .....92..
    out: |
      163798542
      524136798
      789542136
      416387925
      378925461
      952461387
      241673859
      895214673
      637859214
  - in: |-
      ........4
      ...4..158
      ....5172.
      ....8.5.1
      61......9
      8.3......
      .562.....
      .....6.9.
      .2431....
    hidden: true
    out: |
      581627934
      267439158
      349851726
      472983561
      615742389
      893165247
      756294813
      138576492
      924318675
  - in: |-
      ..9....3.
      ...3.5.2.
      .....14.6
      9.3.2..4.
      7........
      .124..9..
      ..17.3..5
      ...6...7.
      ..4.5.8..
    hidden: true
    out: |
      129864537
      486375129
      537291486
      953126748
      748539612
      612487953
      861743295
      295618374
      374952861
  - in: |-
      7...94.1.
      429......
      ..8.3....
      ...8..6..
      13......2
      .84.....5
      9...2...3
      3..459...
      .6....5..
    hidden: true
    out: |
      753294816
      429186357
      618537924
      597842631
      136975482
      284361795
      945628173
      371459268
      862713549
---

La entrada trae un sudoku en 9 líneas de 9 caracteres, con un punto en cada casilla vacía. Complétalo para que cada fila, cada columna y cada caja de 3 por 3 tenga los dígitos del 1 al 9 sin repetir, y muestra la grilla resuelta. Cada sudoku de las pruebas tiene una sola solución.

Con la entrada:

```
16.79...2
.2..3....
7......3.
..6..7..5
37..2....
9.....38.
....73.5.
89.....7.
.....92..
```

La salida es:

```output
163798542
524136798
789542136
416387925
378925461
952461387
241673859
895214673
637859214
```

<!-- plantilla -->
```c
#include <stdio.h>

char grilla[9][11];

/* Retorna 1 si el dígito d se puede poner en la casilla (f, c). */
int sePuede(int f, int c, char d) {
    return 0;
}

/* Completa la grilla desde la casilla número k. Retorna 1 si lo logra. */
int resolver(int k) {
    return 0;
}

int main(void) {
    for (int f = 0; f < 9; f++) {
        scanf("%10s", grilla[f]);
    }
    resolver(0);
    for (int f = 0; f < 9; f++) {
        printf("%s\n", grilla[f]);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

char grilla[9][11];

/* Retorna 1 si el dígito d se puede poner en la casilla (f, c). */
int sePuede(int f, int c, char d) {
    for (int i = 0; i < 9; i++) {
        if (grilla[f][i] == d || grilla[i][c] == d) {
            return 0;
        }
    }
    int f0 = f / 3 * 3;
    int c0 = c / 3 * 3;
    for (int i = f0; i < f0 + 3; i++) {
        for (int j = c0; j < c0 + 3; j++) {
            if (grilla[i][j] == d) {
                return 0;
            }
        }
    }
    return 1;
}

/* Completa la grilla desde la casilla número k. Retorna 1 si lo logra. */
int resolver(int k) {
    while (k < 81 && grilla[k / 9][k % 9] != '.') {
        k++;
    }
    if (k == 81) {
        return 1;
    }
    int f = k / 9;
    int c = k % 9;
    for (char d = '1'; d <= '9'; d++) {
        if (sePuede(f, c, d)) {
            grilla[f][c] = d;
            if (resolver(k + 1)) {
                return 1;
            }
            grilla[f][c] = '.';
        }
    }
    return 0;
}

int main(void) {
    for (int f = 0; f < 9; f++) {
        scanf("%10s", grilla[f]);
    }
    resolver(0);
    for (int f = 0; f < 9; f++) {
        printf("%s\n", grilla[f]);
    }
    return 0;
}
```

<!-- explicacion -->
La vuelta atrás llena las casillas vacías en orden, y en cada una prueba solo los dígitos que no chocan con lo que ya está escrito. Si una casilla se queda sin opciones, alguna decisión anterior fue equivocada: la casilla se vacía, y la recursión vuelve a la anterior para probar su siguiente dígito.

Revisar los 9 dígitos en cada casilla parece mucho, pero la poda es tan fuerte que un sudoku como estos se resuelve en milisegundos. Elegir primero la casilla vacía con menos opciones podaría todavía más.

<!-- pasos -->
1. Para saber si un dígito cabe, búscalo en su fila, en su columna y en su caja.
2. Para encontrar dónde empieza la caja, divide la fila y la columna por 3 y vuelve a multiplicar.
3. Para resolver, avanza hasta la primera casilla vacía. Si no queda ninguna, terminaste.
4. Prueba ahí cada dígito que quepa e intenta resolver el resto.
5. Si el resto se pudo, avisa que sí. Si no, vacía la casilla y prueba con el siguiente.

<!-- ojo -->
La grilla guarda caracteres: el dígito 5 es '5', no el número 5.

<!-- pregunta -->
```quiz
question: En la fila de una casilla están 1, 2, 3 y 4, en su columna 4, 5 y 6, y en su caja 6, 7 y 8. ¿Qué dígito va?
options:
  - "4"
  - "5"
  - "9"
answer: 2
explain: Es el único que no está en ninguna de las tres.
```
