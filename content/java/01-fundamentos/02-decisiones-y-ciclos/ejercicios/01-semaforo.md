---
title: Semáforo
difficulty: facil
minutes: 5
tags:
  - switch con String
  - toLowerCase
summary: Usa un switch sobre un texto para decir qué hacer frente a cada color.
hints:
  - En Java, switch funciona con textos. Cada case compara con equals, no con ==.
  - text: 'Pasa el color a minúsculas antes del switch: switch (color.toLowerCase()). Así "Verde" y "VERDE" caen en case "verde".'
    after: 2
tests:
  - in: Verde
    out: |
      Avanza
  - in: ROJO
    out: |
      Detente
  - in: amarillo
    hidden: true
    out: |
      Precaución
  - in: Azul
    hidden: true
    out: |
      No conozco el color Azul
---

Lee el color de un semáforo, escrito con cualquier mezcla de mayúsculas y minúsculas, y muestra qué hacer:

| Color | Muestra |
| --- | --- |
| verde | `Avanza` |
| amarillo | `Precaución` |
| rojo | `Detente` |

Con cualquier otro color, muestra `No conozco el color` seguido del color, tal como llegó.

Con la entrada `Verde`, la salida es:

```output
Avanza
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String color = lector.readLine();
        switch (color.toLowerCase()) {
            case "verde":
                System.out.println("Avanza");
                break;
            case "amarillo":
                System.out.println("Precaución");
                break;
            case "rojo":
                System.out.println("Detente");
                break;
            default:
                System.out.println("No conozco el color " + color);
        }
    }
}
```

<!-- explicacion -->
En C, `switch` solo acepta enteros y caracteres; Java también acepta textos y los compara con `equals`, así que no cae en la trampa de `==`. Como `toLowerCase` entrega un texto nuevo, `color` conserva lo que escribió el usuario y el `default` lo muestra tal cual. Con la forma de flechas de Java 14 cada caso cabe en una línea y no necesita `break`: `case "verde" -> System.out.println("Avanza");`.

<!-- pasos -->
1. Lee el color y pásalo a minúsculas para comparar.
2. Compáralo con los tres colores y muestra lo que corresponde a cada uno.
3. Si no es ninguno, muestra el aviso con el color.

<!-- ojo -->
El aviso muestra el color tal como llegó, no el que pasaste a minúsculas.
