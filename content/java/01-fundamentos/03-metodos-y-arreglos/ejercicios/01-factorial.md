---
title: Factorial
difficulty: facil
minutes: 6
tags:
  - métodos
  - long
summary: Calcula el factorial de un número con un método.
hints:
  - El factorial de n es 1 × 2 × ... × n, y el de 0 es 1.
  - text: 'Escribe static long factorial(int n) con un acumulador que parte en 1 y un for de 2 a n. Usa long: el factorial de 20 no cabe en un int.'
    after: 2
tests:
  - in: '5'
    out: |
      5! = 120
  - in: '0'
    out: |
      0! = 1
  - in: '20'
    hidden: true
    out: |
      20! = 2432902008176640000
  - in: '1'
    hidden: true
    out: |
      1! = 1
---

Lee un entero `n` entre 0 y 20 y muestra su factorial. Calcúlalo en un método `factorial` que reciba `n` y devuelva el resultado.

Con la entrada `5`, la salida es:

```output
5! = 120
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static long factorial(int n) {
        long resultado = 1;
        for (int i = 2; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(n + "! = " + factorial(n));
    }
}
```

<!-- explicacion -->
Un `int` llega hasta unos 2.100 millones y 13! ya lo pasa. Con `int`, el resultado da la vuelta y sale un número sin sentido, sin ningún error. `long` alcanza hasta 20!. La versión recursiva de la lección también sirve.
