---
title: Vuelta atrás
minutes: 16
---

Algunos problemas piden construir algo que cumpla reglas: ubicar piezas en un tablero, completar una grilla, elegir un grupo de objetos. La **vuelta atrás** (backtracking) arma la solución de a una decisión: en cada paso prueba las opciones que no rompen ninguna regla, y si ninguna sirve, deshace la última decisión y prueba la siguiente.

Es un DFS sobre un grafo implícito: cada estado es una solución a medio armar, y cada decisión lleva a un estado con una pieza más. Como cada estado se alcanza de una sola forma, el grafo es un árbol y no hace falta marcar visitados.

```pip
idea: "Toda vuelta atrás tiene la misma forma: toma una decisión, sigue con el resto y, al volver, deshazla."
```

## N reinas

El problema clásico es ubicar `n` reinas en un tablero de `n` por `n` sin que ninguna ataque a otra. Una reina ataca a lo largo de su fila, su columna y sus dos diagonales, así que hay exactamente una reina por fila, y se pueden ubicar fila por fila.

En una diagonal que baja hacia la derecha, `f - c` es igual en todas sus casillas, y en una que baja hacia la izquierda, `f + c` es igual. Con tres arreglos de marcas, revisar si una casilla está atacada cuesta O(1):

```c run
#include <stdio.h>

int n;
int columna[12];                 /* columna[f]: columna de la reina de la fila f */
int usadaCol[12], usadaSuma[24], usadaResta[24];
int soluciones;
int primera[12];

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
        if (usadaCol[c] || usadaSuma[f + c] || usadaResta[f - c + n]) {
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
    for (n = 4; n <= 8; n++) {
        soluciones = 0;
        colocar(0);
        printf("%d reinas: %d soluciones\n", n, soluciones);
    }
    n = 6;
    soluciones = 0;
    colocar(0);
    printf("Primera solucion con 6:\n");
    for (int f = 0; f < n; f++) {
        for (int c = 0; c < n; c++) {
            printf("%c", primera[f] == c ? 'Q' : '.');
        }
        printf("\n");
    }
    return 0;
}
```

```output
4 reinas: 2 soluciones
5 reinas: 10 soluciones
6 reinas: 4 soluciones
7 reinas: 40 soluciones
8 reinas: 92 soluciones
Primera solucion con 6:
.Q....
...Q..
.....Q
Q.....
..Q...
....Q.
```

Cada llamada a `colocar(f)` prueba las columnas de la fila `f`. Cuando una sirve, la marca, sigue con la fila siguiente, y al volver la desmarca: eso es la vuelta atrás. A `f - c` se le suma `n` para que el índice nunca sea negativo.

```quiz
question: ¿Por qué se desmarcan la columna y las diagonales después de llamar a colocar(f + 1)?
options:
  - Para liberar memoria.
  - Porque al volver, la reina de la fila f se cambia a otra columna, y las casillas que atacaba ya no están ocupadas.
  - Porque la función es recursiva y C lo exige.
  - No hace falta, es solo por orden.
answer: 1
explain: Las marcas describen el tablero a medio armar. Al deshacer la decisión, el tablero vuelve a como estaba antes de ubicar esa reina, y las siguientes opciones se revisan con las marcas correctas.
```

## Podar temprano

Probar todas las formas de poner una reina por fila serían 8^8, casi 17 millones de tableros para `n = 8`. El programa revisa los ataques al ubicar cada reina, y así descarta una rama completa del árbol en cuanto deja de ser posible. A eso se le llama **podar**, y es lo que hace que la vuelta atrás sea práctica: mientras antes se descubre que una rama no lleva a nada, menos estados se visitan.

```pip
idea: Revisa las reglas al tomar cada decisión, y no cuando la solución ya está armada.
question: Armas claves de 4 dígitos sin repetir ninguno, y las dos primeras cifras son 1 y 1. ¿Cuántas claves descartas de una vez?
options:
  - "1"
  - "10"
  - "100"
answer: 2
explain: Faltaban dos cifras por elegir, con 10 opciones cada una. Ninguna de esas claves se llega a armar.
```

## Sudoku

Un sudoku se resuelve con la misma idea. Se busca la primera casilla vacía y se prueban los dígitos del 1 al 9 que no se repiten en su fila, su columna ni su caja de 3 por 3. Con cada uno se sigue resolviendo el resto, y si ninguno sirve, se vacía la casilla y se vuelve atrás. Cuando no quedan casillas vacías, la grilla está resuelta.

```quiz
question: En un sudoku resuelto con vuelta atrás, ¿qué pasa cuando una casilla vacía no admite ningún dígito?
options:
  - El sudoku no tiene solución.
  - Alguna decisión anterior fue equivocada: se vacía la casilla y se vuelve a la anterior para probar su siguiente dígito.
  - Se pone un 0 y se sigue.
  - Se empieza todo de nuevo desde la primera casilla.
answer: 1
explain: Que una casilla no tenga opciones solo dice que las decisiones tomadas hasta ahí no llevan a una solución. La vuelta atrás cambia la decisión más reciente. Solo si se agotan todas las opciones de la primera casilla, el sudoku no tiene solución.
```
