---
title: Celsius a Fahrenheit
difficulty: facil
minutes: 5
tags:
  - double
  - printf
summary: Convierte una temperatura y la muestra con un decimal.
hints:
  - La fórmula es F = C * 9 / 5 + 32. Lee C con nextDouble.
  - text: 'Para un decimal usa printf con %.1f: System.out.printf("%.1f °F%n", f);'
    after: 2
tests:
  - in: '25'
    out: |
      77.0 °F
  - in: '-40'
    out: |
      -40.0 °F
  - in: '36.6'
    out: |
      97.9 °F
  - in: '0'
    hidden: true
    out: |
      32.0 °F
  - in: '100'
    hidden: true
    out: |
      212.0 °F
---

Lee una temperatura en grados Celsius, que puede tener decimales, y muéstrala en grados Fahrenheit con un decimal. La fórmula es F = C × 9 / 5 + 32.

Con la entrada `25`, la salida es:

```output
77.0 °F
```

Con `36.6`:

```output
97.9 °F
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double celsius = sc.nextDouble();
        double fahrenheit = celsius * 9 / 5 + 32;
        System.out.printf("%.1f °F%n", fahrenheit);
    }
}
```

<!-- explicacion -->
El orden importa: `celsius * 9 / 5` parte con un `double`, así que todo se calcula con decimales. Si escribes `9 / 5 * celsius`, Java hace primero `9 / 5` entre enteros, que da 1, y el resultado sale mal.
