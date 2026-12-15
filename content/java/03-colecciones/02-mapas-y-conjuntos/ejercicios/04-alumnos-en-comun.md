---
title: Alumnos en común
difficulty: media
minutes: 10
tags:
  - TreeSet
  - operaciones de conjuntos
summary: Compara las listas de dos ramos con operaciones de conjuntos.
hints:
  - Lee cada ramo en su propio TreeSet<String>.
  - text: Para cada operación, parte de una copia, new TreeSet<>(a), y aplica retainAll o removeAll.
    after: 2
tests:
  - in: |-
      4
      Ana Luis Pip Sofia
      3
      Pip Bruno Ana
    out: |
      En los dos: [Ana, Pip]
      Solo en A: [Luis, Sofia]
      Solo en B: [Bruno]
  - in: |-
      1
      Ana
      1
      Luis
    out: |
      En los dos: []
      Solo en A: [Ana]
      Solo en B: [Luis]
  - in: |-
      3
      c b a
      3
      a b c
    hidden: true
    out: |
      En los dos: [a, b, c]
      Solo en A: []
      Solo en B: []
---

Lee la cantidad de alumnos del ramo A y sus nombres, y después lo mismo para el ramo B. Muestra, en orden alfabético, los que están en los dos ramos, los que solo están en A y los que solo están en B. Si un grupo queda vacío, muestra `[]`, como lo hace `println` con un conjunto vacío.

Con esta entrada:

```text
4
Ana Luis Pip Sofia
3
Pip Bruno Ana
```

la salida es:

```output
En los dos: [Ana, Pip]
Solo en A: [Luis, Sofia]
Solo en B: [Bruno]
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    static TreeSet<String> leer(Scanner sc) {
        int n = sc.nextInt();
        TreeSet<String> ramo = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            ramo.add(sc.next());
        }
        return ramo;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeSet<String> a = leer(sc);
        TreeSet<String> b = leer(sc);
        TreeSet<String> ambos = new TreeSet<>(a);
        ambos.retainAll(b);
        TreeSet<String> soloA = new TreeSet<>(a);
        soloA.removeAll(b);
        TreeSet<String> soloB = new TreeSet<>(b);
        soloB.removeAll(a);
        System.out.println("En los dos: " + ambos);
        System.out.println("Solo en A: " + soloA);
        System.out.println("Solo en B: " + soloB);
    }
}
```

<!-- explicacion -->
Sin las copias, `a.retainAll(b)` dejaría en `a` solo los comunes, y la siguiente operación partiría de un conjunto ya cambiado. Un método `leer` que recibe el `Scanner` evita escribir dos veces el mismo ciclo de lectura.
