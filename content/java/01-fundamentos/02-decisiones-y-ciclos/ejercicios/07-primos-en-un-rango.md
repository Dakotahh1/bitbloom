---
title: Primos en un rango
difficulty: dificil
minutes: 15
tags:
  - for anidado
  - break
summary: Muestra los números primos entre dos límites.
hints:
  - Un número n mayor que 1 es primo si ningún número entre 2 y n - 1 lo divide.
  - text: 'Basta probar divisores mientras d * d <= n: si n tiene un divisor mayor que su raíz, también tiene uno menor.'
    after: 2
  - text: Para separar con espacios sin dejar uno al final, muestra el espacio antes de cada primo menos el primero.
    after: 3
tests:
  - in: 10 30
    out: |
      11 13 17 19 23 29
  - in: 24 28
    out: |
      Sin primos
  - in: 1 10
    hidden: true
    out: |
      2 3 5 7
  - in: 2 2
    hidden: true
    out: |
      2
---

Lee dos enteros `a` y `b`, con `a <= b`, y muestra en una línea los números primos entre ellos, ambos incluidos, separados por un espacio. Si no hay ninguno, muestra `Sin primos`.

Con la entrada `10 30`, la salida es:

```output
11 13 17 19 23 29
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        boolean hayPrimos = false;
        for (int n = a; n <= b; n++) {
            if (n < 2) {
                continue;
            }
            boolean primo = true;
            for (int d = 2; d * d <= n; d++) {
                if (n % d == 0) {
                    primo = false;
                    break;
                }
            }
            if (primo) {
                if (hayPrimos) {
                    System.out.print(" ");
                }
                System.out.print(n);
                hayPrimos = true;
            }
        }
        if (hayPrimos) {
            System.out.println();
        } else {
            System.out.println("Sin primos");
        }
    }
}
```

<!-- explicacion -->
El ciclo de adentro busca un divisor y se detiene en el primero que encuentra. Probar solo hasta la raíz (`d * d <= n`) ahorra mucho trabajo: para 97 son 8 pruebas en vez de 95. El 1 no es primo, por eso el `continue` salta todo lo menor que 2.
