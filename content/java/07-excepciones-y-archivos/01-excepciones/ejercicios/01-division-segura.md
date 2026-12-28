---
title: División segura
difficulty: facil
minutes: 8
tags:
  - try-catch
  - ArithmeticException
summary: Divide pares de números y atrapa la división por cero.
hints:
  - Pon la división dentro de un try y atrapa ArithmeticException.
  - text: El resto también falla con divisor cero, así que calcula los dos dentro del try.
    after: 2
tests:
  - in: |-
      17 5
      8 0
      -9 4
      0 3
    out: |
      17 / 5 = 3, resto 2
      8 / 0: no se puede dividir por cero
      -9 / 4 = -2, resto -1
      0 / 3 = 0, resto 0
  - in: 5 0
    out: |
      5 / 0: no se puede dividir por cero
  - in: |-
      100 7
      0 0
      7 -2
    hidden: true
    out: |
      100 / 7 = 14, resto 2
      0 / 0: no se puede dividir por cero
      7 / -2 = -3, resto 1
---

Lee pares de enteros hasta que se acabe la entrada y muestra el cociente entero y el resto de cada par. Si el divisor es cero, muestra el par seguido de `no se puede dividir por cero`. No revises el divisor con un `if`: atrapa la excepción.

Con esta entrada:

```text
17 5
8 0
-9 4
0 3
```

la salida es:

```output
17 / 5 = 3, resto 2
8 / 0: no se puede dividir por cero
-9 / 4 = -2, resto -1
0 / 3 = 0, resto 0
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextInt()) {
            int a = sc.nextInt();
            int b = sc.nextInt();
            try {
                int cociente = a / b;
                int resto = a % b;
                System.out.println(a + " / " + b + " = " + cociente + ", resto " + resto);
            } catch (ArithmeticException e) {
                System.out.println(a + " / " + b + ": no se puede dividir por cero");
            }
        }
    }
}
```

<!-- explicacion -->
Si `a / b` falla, las dos líneas siguientes del `try` se saltan y el programa pasa al `catch`; después, el ciclo sigue con el próximo par. Con números enteros, Java corta el cociente hacia el cero, y el resto tiene el signo del dividendo: por eso `-9 / 4` da `-2` con resto `-1`.

<!-- pasos -->
1. Lee pares mientras queden enteros.
2. Dentro del try, calcula el cociente y el resto, y muestra la línea.
3. Si el divisor era cero, la cuenta lanza la excepción: atrápala y muestra el aviso.

<!-- ojo -->
El enunciado pide no revisar el divisor con un if.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra con «0 5»?
options:
  - "0 / 5: no se puede dividir por cero"
  - "0 / 5 = 0, resto 0"
  - Nada, porque el resultado es cero
answer: 1
explain: El problema es dividir por cero, no dividir un cero.
```
