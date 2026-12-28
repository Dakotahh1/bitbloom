---
title: La vía muerta
difficulty: media
minutes: 18
tags:
  - Stack
  - ArrayList
summary: Reordena los vagones de un tren usando una vía sin salida como pila.
hints:
  - La vía sin salida es una Stack<Integer>. Los vagones entran en orden, así que basta recordar cuál es el siguiente que falta por entrar.
  - text: Por cada vagón que debe salir, haz entrar vagones hasta que ese quede en la cima. Si ya entró y no está en la cima, el orden es imposible.
    after: 2
  - text: No muestres las maniobras mientras las haces. Guárdalas en un ArrayList<String> y muéstralas solo si llegas al final.
    after: 3
tests:
  - in: |-
      4
      2 4 3 1
    out: |
      entra 1
      entra 2
      sale 2
      entra 3
      entra 4
      sale 4
      sale 3
      sale 1
  - in: |-
      4
      4 1 2 3
    out: |
      Imposible
  - in: |-
      3
      1 2 3
    hidden: true
    out: |
      entra 1
      sale 1
      entra 2
      sale 2
      entra 3
      sale 3
  - in: |-
      5
      3 2 5 4 1
    hidden: true
    out: |
      entra 1
      entra 2
      entra 3
      sale 3
      sale 2
      entra 4
      entra 5
      sale 5
      sale 4
      sale 1
  - in: |-
      3
      3 1 2
    hidden: true
    out: |
      Imposible
---

A una estación llegan los vagones 1, 2, 3, …, `n`, en ese orden, y tienen que salir en otro. Para reordenarlos hay una sola vía sin salida: cada vagón entra a ella, y el último que entró es el primero que puede salir.

Lee `n` y, en la línea siguiente, el orden en que deben salir los vagones. Muestra las maniobras, `entra` o `sale` con el número del vagón, haciendo entrar un vagón solo cuando haga falta. Si ese orden no se puede lograr, muestra únicamente `Imposible`.

Con esta entrada:

```text
4
2 4 3 1
```

la salida es:

```output
entra 1
entra 2
sale 2
entra 3
entra 4
sale 4
sale 3
sale 1
```

Con el orden `4 1 2 3`:

```output
Imposible
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;
import java.util.Stack;

public class Main {
    static ArrayList<String> maniobras(int[] orden) {
        ArrayList<String> pasos = new ArrayList<>();
        Stack<Integer> via = new Stack<>();
        int siguiente = 1;
        for (int vagon : orden) {
            while (siguiente <= vagon) {
                via.push(siguiente);
                pasos.add("entra " + siguiente);
                siguiente++;
            }
            if (via.peek() != vagon) {
                return null;
            }
            via.pop();
            pasos.add("sale " + vagon);
        }
        return pasos;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(lector.readLine());
        String[] partes = lector.readLine().split(" ");
        int[] orden = new int[n];
        for (int i = 0; i < n; i++) {
            orden[i] = Integer.parseInt(partes[i]);
        }
        ArrayList<String> pasos = maniobras(orden);
        if (pasos == null) {
            System.out.println("Imposible");
        } else {
            for (String paso : pasos) {
                System.out.println(paso);
            }
        }
    }
}
```

<!-- explicacion -->
Cada vagón entra una vez y sale una vez, así que el programa da a lo más `2n` pasos. En `4 1 2 3`, para sacar el 4 hay que hacer entrar todos, y entonces en la cima queda el 3, no el 1. `peek()` nunca se llama con la vía vacía: o el vagón acaba de entrar, o ya había entrado y sigue adentro. En `via.peek() != vagon` se compara un `Integer` con un `int`, y Java convierte el primero a `int`; entre dos `Integer` habría que usar `equals`.

<!-- pasos -->
1. Usa una pila como vía y lleva la cuenta de cuál es el próximo vagón en entrar.
2. Por cada vagón que debe salir, haz entrar los que falten hasta que él esté adentro.
3. Mira el que está encima de la pila. Si es el que buscas, sácalo.
4. Si es otro, el que buscas quedó tapado y ese orden no se puede.
5. Guarda las maniobras en una lista y muéstralas solo si todo salió bien.

<!-- ojo -->
Si es imposible, no puede aparecer ninguna maniobra antes del mensaje.

<!-- pregunta -->
```quiz
question: Llegan los vagones 1, 2 y 3. ¿Cuál de estos órdenes de salida no se puede lograr?
options:
  - "3, 2, 1"
  - "2, 1, 3"
  - "3, 1, 2"
answer: 2
explain: Para que salga el 3 tienen que entrar los tres, y el 2 queda encima del 1.
```
