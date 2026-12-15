---
title: Palabras sin repetir
difficulty: facil
minutes: 6
tags:
  - LinkedHashSet
summary: Quita las palabras repetidas sin cambiar el orden.
hints:
  - Un LinkedHashSet no guarda repetidos y mantiene el orden de llegada.
  - text: add devuelve false si la palabra ya estaba. Úsalo para contar las repetidas.
    after: 2
tests:
  - in: uno dos uno tres dos uno
    out: |
      uno dos tres
      Repetidas: 3
  - in: solo
    out: |
      solo
      Repetidas: 0
  - in: a b c d
    hidden: true
    out: |
      a b c d
      Repetidas: 0
---

Lee palabras hasta que se acabe la entrada. Muéstralas sin repetir, en el orden en que aparecieron por primera vez y separadas por un espacio, y después cuántas repetidas se descartaron.

Con la entrada `uno dos uno tres dos uno`, la salida es:

```output
uno dos tres
Repetidas: 3
```

<!-- solucion -->
```java
import java.util.LinkedHashSet;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedHashSet<String> palabras = new LinkedHashSet<>();
        int repetidas = 0;
        while (sc.hasNext()) {
            if (!palabras.add(sc.next())) {
                repetidas++;
            }
        }
        System.out.println(String.join(" ", palabras));
        System.out.println("Repetidas: " + repetidas);
    }
}
```

<!-- explicacion -->
`String.join` acepta cualquier colección de textos, no solo listas. Con un `HashSet` las palabras tampoco se repetirían, pero el orden se perdería; con un `TreeSet` quedarían en orden alfabético.
