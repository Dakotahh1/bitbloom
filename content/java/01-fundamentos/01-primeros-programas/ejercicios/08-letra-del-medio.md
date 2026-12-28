---
title: El centro de una palabra
difficulty: dificil
minutes: 10
tags:
  - substring
  - división entera
summary: Muestra la letra del medio de una palabra, o las dos del medio si su largo es par.
hints:
  - Prueba a mano con una palabra de 4 letras y otra de 5. ¿En qué posición empieza el centro y en cuál termina?
  - text: El centro va desde la posición (n - 1) / 2 hasta la n / 2, incluida. Con largo impar, las dos son la misma.
    after: 2
  - text: substring no incluye el final, así que el segundo número es n / 2 + 1.
    after: 3
tests:
  - in: Java
    out: |
      Letras: 4
      Centro: av
  - in: Pip
    out: |
      Letras: 3
      Centro: i
  - in: Valparaiso
    hidden: true
    out: |
      Letras: 10
      Centro: ar
  - in: a
    hidden: true
    out: |
      Letras: 1
      Centro: a
  - in: programa
    hidden: true
    out: |
      Letras: 8
      Centro: gr
---

Lee una palabra y muestra cuántas letras tiene y su centro: la letra del medio si la cantidad de letras es impar, o las dos del medio si es par.

Todavía no hace falta un `if`: con divisiones enteras, los mismos dos índices sirven para los dos casos.

Con la entrada `Java`, la salida es:

```output
Letras: 4
Centro: av
```

Con `Pip`:

```output
Letras: 3
Centro: i
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String palabra = lector.readLine();
        int n = palabra.length();
        System.out.println("Letras: " + n);
        System.out.println("Centro: " + palabra.substring((n - 1) / 2, n / 2 + 1));
    }
}
```

<!-- explicacion -->
Con 4 letras, `(4 - 1) / 2` es 1 y `4 / 2 + 1` es 3: el centro va de la posición 1 a la 2. Con 5 letras, `(5 - 1) / 2` y `5 / 2` valen 2, así que `substring(2, 3)` entrega una sola letra. La división entera descarta los decimales justo de la forma que hace falta. Funciona incluso con una palabra de una letra: `substring(0, 1)`.

<!-- pasos -->
1. Lee la palabra y obtén su largo.
2. El centro empieza en el largo menos uno, dividido por 2.
3. El centro termina en el largo dividido por 2.
4. Muestra el pedazo entre esas dos posiciones, con la última incluida.

<!-- ojo -->
Al sacar un pedazo, la posición final no se incluye: hay que pedir una más.

<!-- pregunta -->
```quiz
question: En una palabra de 6 letras, ¿en qué posiciones están las dos del medio, contando desde 0?
options:
  - "2 y 3"
  - "3 y 4"
  - "1 y 2"
answer: 0
explain: "Las posiciones van de 0 a 5: quedan dos letras antes y dos después."
```
