---
title: Los tres mejores
difficulty: facil
minutes: 8
tags:
  - ordenar
  - Comparator
summary: Muestra los tres puntajes más altos.
hints:
  - Ordena de mayor a menor con lista.sort(Comparator.reverseOrder()), o con sort y después reverse.
  - text: Recorre hasta Math.min(3, lista.size()) para no salirte si hay menos de tres.
    after: 2
tests:
  - in: 40 95 70 95 12 60
    out: |
      95 95 70
  - in: 8 3
    out: |
      8 3
  - in: 1 2 3 4 5 6 7 8 9 10
    hidden: true
    out: |
      10 9 8
---

Lee puntajes enteros hasta que se acabe la entrada y muestra los tres más altos, de mayor a menor y en una línea. Si un puntaje se repite, cuenta las dos veces. Si hay menos de tres, muestra los que haya.

Con la entrada `40 95 70 95 12 60`, la salida es:

```output
95 95 70
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> puntajes = new ArrayList<>();
        while (sc.hasNextInt()) {
            puntajes.add(sc.nextInt());
        }
        puntajes.sort(Comparator.reverseOrder());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < Math.min(3, puntajes.size()); i++) {
            if (i > 0) {
                sb.append(' ');
            }
            sb.append(puntajes.get(i));
        }
        System.out.println(sb);
    }
}
```

<!-- explicacion -->
`Comparator.reverseOrder()` es el orden natural al revés, para cualquier tipo que tenga uno: números de mayor a menor, textos de la Z a la A. `Math.min(3, puntajes.size())` resuelve el caso de pocos puntajes sin un `if` aparte.
