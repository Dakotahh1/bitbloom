---
title: Saludo
difficulty: facil
minutes: 4
tags:
  - Scanner
  - nextLine
summary: Lee un nombre completo y saluda.
hints:
  - El nombre puede tener espacios, así que léelo con nextLine.
  - text: 'Une las partes con +: "¡Hola, " + nombre + "!"'
    after: 2
tests:
  - in: Ana María
    out: |
      ¡Hola, Ana María!
  - in: Pip
    out: |
      ¡Hola, Pip!
  - in: José Ignacio Pérez
    hidden: true
    out: |
      ¡Hola, José Ignacio Pérez!
---

Lee el nombre completo de una persona, que puede tener espacios, y salúdala.

Con la entrada `Ana María`, la salida es:

```output
¡Hola, Ana María!
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String nombre = sc.nextLine();
        System.out.println("¡Hola, " + nombre + "!");
    }
}
```

<!-- explicacion -->
`next()` solo leería `Ana`, porque se detiene en el primer espacio. `nextLine()` lee la línea entera. Es como `input()` en Python; en C habrías usado `fgets`.
