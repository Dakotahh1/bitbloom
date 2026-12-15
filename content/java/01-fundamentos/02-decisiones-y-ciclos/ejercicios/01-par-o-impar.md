---
title: Par o impar
difficulty: facil
minutes: 4
tags:
  - if
  - módulo
summary: Dice si un número es par o impar, también con negativos.
hints:
  - Un número es par si el resto de dividirlo por 2 es 0.
  - text: Pregunta por n % 2 == 0. Con negativos, n % 2 puede dar -1, así que comparar con 1 falla.
    after: 2
tests:
  - in: '7'
    out: |
      7 es impar
  - in: '10'
    out: |
      10 es par
  - in: '-3'
    hidden: true
    out: |
      -3 es impar
  - in: '0'
    hidden: true
    out: |
      0 es par
---

Lee un número entero y di si es par o impar.

Con la entrada `7`, la salida es:

```output
7 es impar
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n % 2 == 0) {
            System.out.println(n + " es par");
        } else {
            System.out.println(n + " es impar");
        }
    }
}
```

<!-- explicacion -->
En Java, como en C, el resto lleva el signo del dividendo: `-3 % 2` da `-1`. Por eso `n % 2 == 1` diría que -3 no es impar. Preguntar por `== 0` funciona con cualquier signo. En Python, `-3 % 2` da 1: es una de las diferencias que conviene recordar.
