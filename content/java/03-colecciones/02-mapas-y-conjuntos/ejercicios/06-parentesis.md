---
title: Paréntesis balanceados
difficulty: media
minutes: 15
tags:
  - ArrayDeque
  - pilas
summary: Revisa con una pila que paréntesis, corchetes y llaves cierren bien.
hints:
  - Recorre cada línea carácter por carácter. Cada apertura, ( [ {, entra a la pila.
  - text: Cada cierre tiene que corresponder a la apertura que está arriba de la pila. Si la pila está vacía o no corresponde, hay un error en esa posición.
    after: 2
  - text: Si al terminar la línea la pila no está vacía, quedó algo abierto y el error está al final, en la posición igual al largo de la línea.
    after: 3
tests:
  - in: |-
      (a + b) * [c - {d / e}]
      (a + b]
      ((x)
      sin parentesis
      )(
    out: |
      Correcto
      Error en la posición 6
      Error en la posición 4
      Correcto
      Error en la posición 0
  - in: '{[()()]}'
    out: |
      Correcto
  - in: |-
      ]
      [(])
      a{b}c(
    hidden: true
    out: |
      Error en la posición 0
      Error en la posición 2
      Error en la posición 6
---

Lee líneas de texto hasta que se acabe la entrada. Por cada una, revisa que los paréntesis `()`, corchetes `[]` y llaves `{}` estén balanceados: cada uno que abre se cierra con su pareja, en el orden correcto. El resto de los caracteres no importa.

Muestra `Correcto`, o `Error en la posición N`, contando desde 0, con la posición del primer cierre que no corresponde. Si sobra alguno abierto, el error está en la posición siguiente al último carácter.

Con esta entrada:

```text
(a + b) * [c - {d / e}]
(a + b]
((x)
sin parentesis
)(
```

la salida es:

```output
Correcto
Error en la posición 6
Error en la posición 4
Correcto
Error en la posición 0
```

<!-- solucion -->
```java
import java.util.ArrayDeque;
import java.util.Scanner;

public class Main {
    static int revisar(String linea) {
        ArrayDeque<Character> pila = new ArrayDeque<>();
        for (int i = 0; i < linea.length(); i++) {
            char c = linea.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                pila.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (pila.isEmpty()) {
                    return i;
                }
                char abre = pila.pop();
                boolean pareja = (abre == '(' && c == ')') || (abre == '[' && c == ']') || (abre == '{' && c == '}');
                if (!pareja) {
                    return i;
                }
            }
        }
        return pila.isEmpty() ? -1 : linea.length();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextLine()) {
            int error = revisar(sc.nextLine());
            if (error == -1) {
                System.out.println("Correcto");
            } else {
                System.out.println("Error en la posición " + error);
            }
        }
    }
}
```

<!-- explicacion -->
La pila recuerda qué está abierto, y lo último que se abrió es lo primero que debe cerrarse: justo lo que entrega `pop`. Es la misma revisión que hace el compilador con las llaves de tu programa, y la razón de que un error de llaves a veces se marque bastante más abajo de donde está el problema.
