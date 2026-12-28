---
title: Filas y columnas
difficulty: media
minutes: 12
tags:
  - matrices
summary: Suma cada fila y cada columna de una matriz.
hints:
  - Lee las dimensiones, crea int[filas][columnas] y llénala con dos ciclos.
  - text: Para sumar una columna, deja fija la columna y recorre las filas. Es el mismo doble ciclo, con los ciclos al revés.
    after: 2
tests:
  - in: |-
      2 3
      1 2 3
      4 5 6
    out: |
      Fila 1: 6
      Fila 2: 15
      Columna 1: 5
      Columna 2: 7
      Columna 3: 9
  - in: |-
      1 1
      9
    out: |
      Fila 1: 9
      Columna 1: 9
  - in: |-
      3 2
      -1 4
      0 0
      7 -3
    hidden: true
    out: |
      Fila 1: 3
      Fila 2: 0
      Fila 3: 4
      Columna 1: 6
      Columna 2: 1
---

Lee la cantidad de filas y de columnas de una matriz de enteros, y después sus valores fila por fila. Muestra la suma de cada fila y después la de cada columna, numerándolas desde 1.

Con esta entrada:

```text
2 3
1 2 3
4 5 6
```

la salida es:

```output
Fila 1: 6
Fila 2: 15
Columna 1: 5
Columna 2: 7
Columna 3: 9
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int filas = sc.nextInt();
        int columnas = sc.nextInt();
        int[][] m = new int[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                m[f][c] = sc.nextInt();
            }
        }
        for (int f = 0; f < filas; f++) {
            int suma = 0;
            for (int c = 0; c < columnas; c++) {
                suma += m[f][c];
            }
            System.out.println("Fila " + (f + 1) + ": " + suma);
        }
        for (int c = 0; c < columnas; c++) {
            int suma = 0;
            for (int f = 0; f < filas; f++) {
                suma += m[f][c];
            }
            System.out.println("Columna " + (c + 1) + ": " + suma);
        }
    }
}
```

<!-- explicacion -->
La suma se reinicia en 0 al empezar cada fila o columna, por eso se declara dentro del ciclo de afuera. El `f + 1` va entre paréntesis para que se sume antes de unirse al texto.

<!-- pasos -->
1. Lee las dos medidas y llena la matriz fila por fila.
2. Para cada fila, parte una suma en cero y recorre sus columnas.
3. Para cada columna haz lo contrario: deja fija la columna y recorre las filas.
4. Muestra cada suma con su número, contando desde 1.

<!-- ojo -->
La suma vuelve a cero al empezar cada fila y cada columna.

<!-- pregunta -->
```quiz
question: Las filas de la matriz son 1 2 y 3 4. ¿Cuánto suma la columna 1?
options:
  - "3"
  - "4"
  - "7"
answer: 1
explain: "La columna 1 es el primer valor de cada fila: 1 y 3."
```
