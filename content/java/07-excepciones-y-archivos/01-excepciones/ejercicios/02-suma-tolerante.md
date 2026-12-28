---
title: Suma tolerante
difficulty: facil
minutes: 10
tags:
  - try-catch
  - InputMismatchException
summary: Suma los enteros de la entrada y salta lo que no lo sea.
hints:
  - Llama a nextInt dentro de un try y atrapa InputMismatchException, que se importa desde java.util.
  - text: Cuando nextInt falla, el dato malo sigue en la entrada. Sácalo con next(), que además te sirve para mostrarlo.
    after: 2
tests:
  - in: 10 veinte 5 3.5 -2 x
    out: |
      Ignoro veinte
      Ignoro 3.5
      Ignoro x
      Suma: 13
      Ignorados: 3
  - in: 1 2 3
    out: |
      Suma: 6
      Ignorados: 0
  - in: |-
      uno
      dos tres
      4
    hidden: true
    out: |
      Ignoro uno
      Ignoro dos
      Ignoro tres
      Suma: 4
      Ignorados: 3
---

Lee datos hasta que se acabe la entrada. Algunos son enteros y otros no. Suma los enteros leyéndolos con `nextInt`, y cuando un dato no lo sea, atrapa la excepción y muestra `Ignoro` y el dato. Al final, muestra la suma y cuántos datos ignoraste.

Con la entrada `10 veinte 5 3.5 -2 x`, la salida es:

```output
Ignoro veinte
Ignoro 3.5
Ignoro x
Suma: 13
Ignorados: 3
```

<!-- solucion -->
```java
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int suma = 0;
        int ignorados = 0;
        while (sc.hasNext()) {
            try {
                suma += sc.nextInt();
            } catch (InputMismatchException e) {
                System.out.println("Ignoro " + sc.next());
                ignorados++;
            }
        }
        System.out.println("Suma: " + suma);
        System.out.println("Ignorados: " + ignorados);
    }
}
```

<!-- explicacion -->
`hasNext()` pregunta si queda cualquier dato, sea o no un número. Si `nextInt` falla, no consume el dato, así que el `next()` del `catch` es indispensable: sin él, el ciclo volvería a tropezar con el mismo dato para siempre. Otra forma de resolverlo, sin excepciones, es preguntar antes con `hasNextInt()`.

<!-- pasos -->
1. Repite mientras quede algún dato, sea entero o no.
2. Intenta leer un entero y sumarlo.
3. Si falla, saca el dato como texto, muéstralo y cuéntalo.
4. Al final muestra la suma y los ignorados.

<!-- ojo -->
El dato que falló sigue esperando en la entrada hasta que alguien lo saque.

<!-- pregunta -->
```quiz
question: Llega el dato 3.5. ¿Qué pasa con él?
options:
  - Se suma como 3
  - Se ignora
  - Se suma como 3.5
answer: 1
explain: No es un entero, así que nextInt lanza la excepción.
```
