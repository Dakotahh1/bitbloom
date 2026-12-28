---
title: ¿Es una edad?
difficulty: facil
minutes: 6
tags:
  - hasNextInt
  - if
summary: Revisa con hasNextInt si lo que se escribió es un número antes de leerlo.
hints:
  - sc.hasNextInt() responde si lo que viene es un entero, sin leerlo. Pregunta primero y lee después.
  - text: Si no es un entero, sc.next() lo lee como texto para que puedas mostrarlo.
    after: 2
tests:
  - in: '19'
    out: |
      Edad: 19
  - in: diecinueve
    out: |
      No es un número: diecinueve
  - in: '150'
    hidden: true
    out: |
      Edad fuera de rango
  - in: '-3'
    hidden: true
    out: |
      Edad fuera de rango
  - in: '4.5'
    hidden: true
    out: |
      No es un número: 4.5
  - in: '0'
    hidden: true
    out: |
      Edad: 0
---

Lee lo que escriba el usuario y revisa si es una edad válida:

- si es un entero entre 0 y 120, muestra `Edad:` y el número;
- si es un entero fuera de ese rango, muestra `Edad fuera de rango`;
- si no es un entero, muestra `No es un número:` y lo que se escribió.

Con la entrada `19`, la salida es:

```output
Edad: 19
```

Con `diecinueve`:

```output
No es un número: diecinueve
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (sc.hasNextInt()) {
            int edad = sc.nextInt();
            if (edad >= 0 && edad <= 120) {
                System.out.println("Edad: " + edad);
            } else {
                System.out.println("Edad fuera de rango");
            }
        } else {
            System.out.println("No es un número: " + sc.next());
        }
    }
}
```

<!-- explicacion -->
Si llamas a `nextInt()` y viene `diecinueve`, el programa se detiene con un `InputMismatchException`. `hasNextInt()` mira lo que viene sin sacarlo, así que después puedes leerlo como número o como texto. `4.5` tampoco es un entero, así que cae en la última rama. En C, `scanf` habría devuelto 0 sin avisar; en Python, `int()` habría lanzado un `ValueError`.

<!-- pasos -->
1. Antes de leer, pregunta si lo que viene es un entero.
2. Si lo es, léelo y revisa que esté entre 0 y 120.
3. Si no lo es, léelo como texto y muéstralo con su aviso.

<!-- ojo -->
El 0 y el 120 también son edades válidas.

<!-- pregunta -->
```quiz
question: ¿Qué muestra el programa si escribes 130?
options:
  - "Edad: 130"
  - Edad fuera de rango
  - "No es un número: 130"
answer: 1
explain: Sí es un entero, pero pasa de 120.
```
