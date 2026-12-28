---
title: Números hasta que se acaben
difficulty: dificil
minutes: 14
tags:
  - hasNextInt
  - hasNext
  - while
summary: Lee enteros hasta que se acabe la entrada o llegue algo que no es un número, y dice dónde se detuvo.
hints:
  - while (sc.hasNextInt()) sigue mientras lo que viene sea un entero. Se detiene tanto si se acaba la entrada como si aparece otra cosa.
  - text: Para saber cuál de los dos pasó, pregunta después del ciclo con sc.hasNext(). Si es true, quedó algo sin leer.
    after: 2
  - text: El primer número es a la vez el mayor y el menor. Puedes revisarlo con un contador que todavía vale 0.
    after: 3
tests:
  - in: 4 8 15 x 16
    out: |
      Leídos: 3
      Mayor: 15
      Menor: 4
      Me detuve en: x
  - in: -2 7 7 0
    out: |
      Leídos: 4
      Mayor: 7
      Menor: -2
  - in: ''
    hidden: true
    out: |
      No hay números
  - in: hola 5
    hidden: true
    out: |
      No hay números
      Me detuve en: hola
  - in: '3.5'
    hidden: true
    out: |
      No hay números
      Me detuve en: 3.5
  - in: '42'
    hidden: true
    out: |
      Leídos: 1
      Mayor: 42
      Menor: 42
---

Lee números enteros hasta que se acabe la entrada o hasta que aparezca algo que no sea un entero. Muestra cuántos leíste, el mayor y el menor; si no leíste ninguno, muestra `No hay números`. Si te detuviste por algo que no es un entero, muestra también `Me detuve en:` y eso que encontraste.

Con la entrada `4 8 15 x 16`, la salida es:

```output
Leídos: 3
Mayor: 15
Menor: 4
Me detuve en: x
```

Con `-2 7 7 0`:

```output
Leídos: 4
Mayor: 7
Menor: -2
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int leidos = 0;
        int mayor = 0;
        int menor = 0;
        while (sc.hasNextInt()) {
            int n = sc.nextInt();
            if (leidos == 0 || n > mayor) {
                mayor = n;
            }
            if (leidos == 0 || n < menor) {
                menor = n;
            }
            leidos++;
        }
        if (leidos == 0) {
            System.out.println("No hay números");
        } else {
            System.out.println("Leídos: " + leidos);
            System.out.println("Mayor: " + mayor);
            System.out.println("Menor: " + menor);
        }
        if (sc.hasNext()) {
            System.out.println("Me detuve en: " + sc.next());
        }
    }
}
```

<!-- explicacion -->
`hasNextInt` y `hasNext` responden sin sacar nada de la entrada, así que después del ciclo la `x` sigue ahí y `sc.next()` la puede leer. El `16` que viene después nunca se lee: el ciclo ya terminó. Otra forma de partir el mayor y el menor es con `Integer.MIN_VALUE` y `Integer.MAX_VALUE`, el menor y el mayor `int` que existen, pero entonces no podrías distinguir una entrada vacía sin el contador.

<!-- pasos -->
1. Repite mientras lo que viene sea un entero: léelo y cuéntalo.
2. El primero que leas es, de partida, el mayor y el menor.
3. Con los demás, cambia el mayor o el menor cuando corresponda.
4. Al terminar, si no leíste ninguno, avisa. Si no, muestra los resultados.
5. Si todavía queda algo por leer, es lo que te detuvo: muéstralo.

<!-- ojo -->
Si todos son negativos, partir con el mayor en cero da un resultado malo.

<!-- pregunta -->
```quiz
question: Con la entrada -5 -2 -9, ¿cuál es el mayor?
options:
  - "0"
  - "-2"
  - "-9"
answer: 1
explain: Tiene que ser uno de los leídos. Por eso se parte con el primero y no con cero.
```
