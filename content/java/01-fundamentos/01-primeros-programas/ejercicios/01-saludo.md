---
title: Saludo
difficulty: facil
minutes: 4
tags:
  - BufferedReader
  - readLine
summary: Lee un nombre completo y saluda.
hints:
  - readLine entrega la línea completa, con sus espacios, así que un solo readLine alcanza para todo el nombre.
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
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String nombre = lector.readLine();
        System.out.println("¡Hola, " + nombre + "!");
    }
}
```

<!-- explicacion -->
`readLine()` entrega la línea entera, con sus espacios y sin el salto de línea del final. Es como `input()` en Python; en C habrías usado `fgets`, que sí deja el salto al final. Con un `Scanner`, `next()` solo leería `Ana`, porque se detiene en el primer espacio; habría que usar `nextLine()`.

<!-- pasos -->
1. Lee la línea completa y guárdala como texto.
2. Muestra el saludo uniendo tres partes: lo que va antes del nombre, el nombre y el signo final.

<!-- ojo -->
Hay signo de exclamación al abrir y al cerrar, y una coma antes del nombre.
