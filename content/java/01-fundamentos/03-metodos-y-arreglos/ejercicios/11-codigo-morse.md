---
title: Código Morse
difficulty: dificil
minutes: 18
tags:
  - arreglos de String
  - StringBuilder
  - split
summary: Traduce palabras a Morse y de vuelta con un arreglo de códigos y dos métodos.
hints:
  - La letra c está en la posición c - 'a' del arreglo. Pasa cada letra a minúscula con Character.toLowerCase antes de restar.
  - text: Para decodificar, lee el resto de la línea con nextLine(), quítale los espacios del principio con trim() y córtala con split(" ").
    after: 2
  - text: Para cada código, busca su posición i en el arreglo comparando con equals. La letra es (char) ('a' + i). Si no aparece, va un '?'.
    after: 3
tests:
  - in: |-
      codificar sos
      decodificar .... --- .-.. .-
      codificar Java
      fin
    out: |
      ... --- ...
      hola
      .--- .- ...- .-
  - in: |-
      decodificar ... --- ...
      fin
    out: |
      sos
  - in: |-
      decodificar .-.-.- ..
      codificar Z
      codificar BitBloom
      fin
    hidden: true
    out: |
      ?i
      --..
      -... .. - -... .-.. --- --- --
---

El código Morse escribe cada letra con puntos y rayas. La plantilla trae un arreglo con los códigos de la `a` a la `z`, en orden. Lee órdenes hasta `fin`:

- `codificar palabra`: muestra el código de cada letra de la palabra, que puede venir con mayúsculas, separados por un espacio;
- `decodificar` seguido, en la misma línea, de códigos separados por un espacio: muestra la palabra en minúsculas. Un código que no esté en la tabla se cambia por `?`.

Haz cada traducción en un método que reciba el arreglo de códigos como parámetro.

Con esta entrada:

```text
codificar sos
decodificar .... --- .-.. .-
codificar Java
fin
```

la salida es:

```output
... --- ...
hola
.--- .- ...- .-
```

<!-- plantilla -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String[] morse = {".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--",
            "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."};
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static String codificar(String palabra, String[] morse) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < palabra.length(); i++) {
            char c = Character.toLowerCase(palabra.charAt(i));
            if (i > 0) {
                sb.append(' ');
            }
            sb.append(morse[c - 'a']);
        }
        return sb.toString();
    }

    static String decodificar(String[] codigos, String[] morse) {
        StringBuilder sb = new StringBuilder();
        for (String codigo : codigos) {
            char letra = '?';
            for (int i = 0; i < morse.length; i++) {
                if (morse[i].equals(codigo)) {
                    letra = (char) ('a' + i);
                }
            }
            sb.append(letra);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        String[] morse = {".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--",
            "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."};
        Scanner sc = new Scanner(System.in);
        String orden = sc.next();
        while (!orden.equals("fin")) {
            if (orden.equals("codificar")) {
                System.out.println(codificar(sc.next(), morse));
            } else {
                String[] codigos = sc.nextLine().trim().split(" ");
                System.out.println(decodificar(codigos, morse));
            }
            orden = sc.next();
        }
    }
}
```

<!-- explicacion -->
Los dos métodos trabajan sobre el mismo arreglo, que reciben como parámetro: no se copia, solo se pasa la referencia. Codificar es directo, porque la letra dice la posición; decodificar obliga a buscar, porque el código no dice dónde está. Después de `sc.next()` lee `decodificar`, `nextLine()` entrega lo que queda de esa línea, con el espacio del principio incluido; por eso va `trim()` antes de `split`.

<!-- pasos -->
1. Para codificar, recorre la palabra en minúsculas: la distancia de cada letra a la a es su posición en la tabla.
2. Junta los códigos con un espacio entre ellos.
3. Para decodificar, corta la línea en códigos y busca cada uno en la tabla.
4. La posición donde lo encuentras, contada desde la a, te da la letra. Si no está, va un signo de pregunta.
5. En el principal, lee cada orden y llama al método que corresponde.

<!-- ojo -->
Al codificar no puede sobrar un espacio al comienzo ni al final.

<!-- pregunta -->
```quiz
question: La a está en la posición 0 de la tabla. ¿En cuál está la d?
options:
  - "4"
  - "3"
  - "2"
answer: 1
explain: "Es la cuarta letra, pero se cuenta desde 0: 'd' - 'a' da 3."
```
