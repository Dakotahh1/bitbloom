---
title: Calculadora robusta
difficulty: dificil
minutes: 20
tags:
  - excepciones propias
  - traducir excepciones
summary: Evalúa expresiones y explica con precisión por qué falla cada una.
hints:
  - 'Un método evaluar(String linea) throws ExpresionException hace todo el trabajo: separa, convierte, revisa y calcula.'
  - text: Separa con linea.trim().split("\\s+"). Para convertir cada número, un método aparte que atrape el NumberFormatException y lance tu excepción.
    after: 2
  - text: La división por cero revísala con un if antes de dividir, y lanza tu excepción con su mensaje.
    after: 3
tests:
  - in: |-
      12 + 5
      7 * x
      10 / 0
      2 ^ 3
      8 -
      100   -   1
      9 / 2
    out: |
      1: 12 + 5 = 17
      2: error, "x" no es un número
      3: error, división por cero
      4: error, operador desconocido: ^
      5: error, se esperaban 3 partes
      6: 100 - 1 = 99
      7: 9 / 2 = 4
      Correctas: 3, con errores: 4
  - in: 3 * 3
    out: |
      1: 3 * 3 = 9
      Correctas: 1, con errores: 0
  - in: |-
      1 + 2 + 3
      a / b
      0 / 5
      5 % 0
    hidden: true
    out: |
      1: error, se esperaban 3 partes
      2: error, "a" no es un número
      3: 0 / 5 = 0
      4: error, operador desconocido: %
      Correctas: 1, con errores: 3
---

Escribe una excepción propia `ExpresionException` y un método `static int evaluar(String linea) throws ExpresionException`. Cada línea debería ser un entero, un operador (`+`, `-`, `*` o `/`, con división entera) y otro entero, separados por uno o más espacios. Si algo falla, el método lanza la excepción con uno de estos mensajes, revisando en este orden:

- `se esperaban 3 partes`, si la línea no tiene exactamente tres partes;
- `"x" no es un número`, con la parte que falló entre comillas, revisando primero el número de la izquierda;
- `operador desconocido: ` y el operador;
- `división por cero`.

Lee líneas hasta que se acabe la entrada. Muestra cada una numerada: si está correcta, con sus tres partes separadas por un solo espacio y su resultado; si no, con su error. Al final, muestra cuántas estaban correctas y cuántas tenían errores.

Con esta entrada:

```text
12 + 5
7 * x
10 / 0
2 ^ 3
8 -
100   -   1
9 / 2
```

la salida es:

```output
1: 12 + 5 = 17
2: error, "x" no es un número
3: error, división por cero
4: error, operador desconocido: ^
5: error, se esperaban 3 partes
6: 100 - 1 = 99
7: 9 / 2 = 4
Correctas: 3, con errores: 4
```

<!-- solucion -->
```java
import java.util.Scanner;

class ExpresionException extends Exception {
    public ExpresionException(String mensaje) {
        super(mensaje);
    }
}

public class Main {
    static int numero(String texto) throws ExpresionException {
        try {
            return Integer.parseInt(texto);
        } catch (NumberFormatException e) {
            throw new ExpresionException("\"" + texto + "\" no es un número");
        }
    }

    static int evaluar(String[] p) throws ExpresionException {
        if (p.length != 3) {
            throw new ExpresionException("se esperaban 3 partes");
        }
        int a = numero(p[0]);
        int b = numero(p[2]);
        switch (p[1]) {
            case "+":
                return a + b;
            case "-":
                return a - b;
            case "*":
                return a * b;
            case "/":
                if (b == 0) {
                    throw new ExpresionException("división por cero");
                }
                return a / b;
            default:
                throw new ExpresionException("operador desconocido: " + p[1]);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int linea = 0;
        int correctas = 0;
        int errores = 0;
        while (sc.hasNextLine()) {
            linea++;
            String[] p = sc.nextLine().trim().split("\\s+");
            try {
                int r = evaluar(p);
                System.out.println(linea + ": " + p[0] + " " + p[1] + " " + p[2] + " = " + r);
                correctas++;
            } catch (ExpresionException e) {
                System.out.println(linea + ": error, " + e.getMessage());
                errores++;
            }
        }
        System.out.println("Correctas: " + correctas + ", con errores: " + errores);
    }
}
```

<!-- explicacion -->
Cada problema tiene un único lugar donde se detecta, y todos salen por la misma puerta: una `ExpresionException` con su mensaje. `main` queda simple, porque solo distingue entre "funcionó" y "falló". La solución recibe las partes ya separadas para poder mostrar la línea limpia, sin los espacios repetidos; también podrías pasarle el texto completo a `evaluar`. El orden de las revisiones decide qué error se informa cuando hay varios: en `7 * x` los dos números se convierten antes de mirar el operador.

<!-- pasos -->
1. Escribe un método que convierta una parte en número, o lance tu excepción con su mensaje.
2. Al evaluar, revisa en orden: que sean tres partes, el número izquierdo, el derecho y el operador.
3. La división por cero se revisa recién al dividir.
4. Corta cada línea por uno o más espacios, sin contar los de las orillas.
5. Intenta evaluarla: muestra el resultado o el error, y lleva las dos cuentas.

<!-- ojo -->
La expresión correcta se muestra con un solo espacio entre sus partes, aunque haya llegado con más.

<!-- pregunta -->
```quiz
question: ¿Qué error da «x ^ 0»?
options:
  - '"x" no es un número'
  - "operador desconocido: ^"
  - división por cero
answer: 0
explain: Los números se revisan antes que el operador.
```
