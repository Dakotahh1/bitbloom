---
title: Sumar o unir
difficulty: facil
minutes: 5
tags:
  - concatenación
  - nextInt
summary: Muestra la suma de dos enteros y los mismos números unidos como texto.
hints:
  - Con +, Java suma mientras los dos lados son números y une en cuanto uno es un texto. Los paréntesis deciden qué se calcula primero.
  - text: 'Para la cuenta, encierra la suma entre paréntesis: a + " + " + b + " = " + (a + b). Para unir, basta un texto antes: "Unidos: " + a + b.'
    after: 2
tests:
  - in: 12 34
    out: |
      12 + 34 = 46
      Unidos: 1234
  - in: 7 0
    out: |
      7 + 0 = 7
      Unidos: 70
  - in: -5 8
    hidden: true
    out: |
      -5 + 8 = 3
      Unidos: -58
  - in: 0 0
    hidden: true
    out: |
      0 + 0 = 0
      Unidos: 00
---

Lee dos números enteros. Muestra la cuenta con su suma y, en la línea siguiente, los dos números pegados uno detrás del otro, como si fueran texto.

Con la entrada `12 34`, la salida es:

```output
12 + 34 = 46
Unidos: 1234
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println(a + " + " + b + " = " + (a + b));
        System.out.println("Unidos: " + a + b);
    }
}
```

<!-- explicacion -->
El mismo `+` hace dos trabajos. En la primera línea, sin los paréntesis, `"... = " + a + b` pegaría los números en vez de sumarlos, porque a esa altura ya se está armando un texto. En la segunda, `"Unidos: " + a` ya es un texto, así que `b` se pega al final. En Python habrías escrito `str(a) + str(b)`; en Java basta con que haya un texto antes.
