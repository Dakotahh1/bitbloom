---
title: Orden alfabético
difficulty: facil
minutes: 6
tags:
  - Collections.sort
summary: Ordena una lista de nombres en los dos sentidos.
hints:
  - Guarda los nombres en un ArrayList<String> y ordénalo con Collections.sort.
  - text: Collections.reverse da vuelta la lista ya ordenada.
    after: 2
tests:
  - in: Tomas Ana Martina Ignacio
    out: |
      [Ana, Ignacio, Martina, Tomas]
      [Tomas, Martina, Ignacio, Ana]
  - in: Pip
    out: |
      [Pip]
      [Pip]
  - in: beto Ana Zoe carla
    hidden: true
    out: |
      [Ana, Zoe, beto, carla]
      [carla, beto, Zoe, Ana]
---

Lee nombres hasta que se acabe la entrada y muéstralos en orden alfabético y después en el orden contrario.

Con la entrada `Tomas Ana Martina Ignacio`, la salida es:

```output
[Ana, Ignacio, Martina, Tomas]
[Tomas, Martina, Ignacio, Ana]
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> nombres = new ArrayList<>();
        while (sc.hasNext()) {
            nombres.add(sc.next());
        }
        Collections.sort(nombres);
        System.out.println(nombres);
        Collections.reverse(nombres);
        System.out.println(nombres);
    }
}
```

<!-- explicacion -->
Mira el último ejemplo: `Ana` y `Zoe` quedan antes que `beto` y `carla`, porque las mayúsculas van antes que las minúsculas. Para un orden que no distinga mayúsculas existe `nombres.sort(String.CASE_INSENSITIVE_ORDER)`.
