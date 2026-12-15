---
title: Palabras más frecuentes
difficulty: media
minutes: 15
tags:
  - mapas
  - Comparator
summary: Muestra las k palabras que más se repiten en un texto.
tests:
  - in: |-
      3
      el sol y la luna y el mar y el cielo
    out: |
      el: 3
      y: 3
      cielo: 1
  - in: |-
      5
      uno dos
    out: |
      dos: 1
      uno: 1
  - in: |-
      2
      B a b A c C c
    hidden: true
    out: |
      c: 3
      a: 2
---

Lee un entero `k` y después palabras hasta que se acabe la entrada. Muestra las `k` palabras que más se repiten, sin distinguir mayúsculas y en minúsculas, de la más repetida a la menos. Si dos palabras se repiten lo mismo, va primero la que está antes en orden alfabético. Si hay menos de `k` palabras distintas, muestra todas.

Con esta entrada:

```text
3
el sol y la luna y el mar y el cielo
```

la salida es:

```output
el: 3
y: 3
cielo: 1
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        TreeMap<String, Integer> conteo = new TreeMap<>();
        while (sc.hasNext()) {
            String p = sc.next().toLowerCase();
            conteo.put(p, conteo.getOrDefault(p, 0) + 1);
        }
        ArrayList<String> palabras = new ArrayList<>(conteo.keySet());
        palabras.sort((a, b) -> {
            int porConteo = Integer.compare(conteo.get(b), conteo.get(a));
            return porConteo != 0 ? porConteo : a.compareTo(b);
        });
        for (int i = 0; i < Math.min(k, palabras.size()); i++) {
            String p = palabras.get(i);
            System.out.println(p + ": " + conteo.get(p));
        }
    }
}
```

<!-- explicacion -->
El mapa cuenta y la lista ordena: se copian las claves a una lista y se ordenan con una lambda que mira el conteo de cada palabra en el mapa. Una lambda puede tener un bloque entre llaves cuando necesita más de una línea, y entonces lleva `return`. Como la lista ya partía en orden alfabético y el ordenamiento de Java no cambia el orden de los empatados, el desempate por nombre ya estaba resuelto, pero escribirlo deja la intención clara.
