---
title: Notas por ramo
difficulty: media
minutes: 12
tags:
  - TreeMap
  - listas como valores
summary: Agrupa las notas de cada ramo y calcula sus promedios.
hints:
  - Usa un TreeMap<String, ArrayList<Double>>. La primera vez que aparece un ramo, créale su lista vacía.
  - text: Después, recorre las claves y calcula el promedio de cada lista.
    after: 2
tests:
  - in: |-
      Calculo 5.5
      Fisica 4.0
      Calculo 6.1
      Algebra 3.9
      Fisica 6.2
      Calculo 4.6
    out: |
      Algebra: 1 nota, promedio 3.9
      Calculo: 3 notas, promedio 5.4
      Fisica: 2 notas, promedio 5.1
  - in: Quimica 7.0
    out: |
      Quimica: 1 nota, promedio 7.0
  - in: |-
      B 1.0
      A 2.0
      B 4.0
      A 3.0
      C 5.5
    hidden: true
    out: |
      A: 2 notas, promedio 2.5
      B: 2 notas, promedio 2.5
      C: 1 nota, promedio 5.5
---

Lee pares de ramo, una palabra, y nota hasta que se acabe la entrada. Muestra cada ramo en orden alfabético con cuántas notas tiene y su promedio con un decimal.

Con esta entrada:

```text
Calculo 5.5
Fisica 4.0
Calculo 6.1
Algebra 3.9
Fisica 6.2
Calculo 4.6
```

la salida es:

```output
Algebra: 1 nota, promedio 3.9
Calculo: 3 notas, promedio 5.4
Fisica: 2 notas, promedio 5.1
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<String, ArrayList<Double>> ramos = new TreeMap<>();
        while (sc.hasNext()) {
            String ramo = sc.next();
            double nota = sc.nextDouble();
            if (!ramos.containsKey(ramo)) {
                ramos.put(ramo, new ArrayList<>());
            }
            ramos.get(ramo).add(nota);
        }
        for (String ramo : ramos.keySet()) {
            ArrayList<Double> notas = ramos.get(ramo);
            double suma = 0;
            for (double n : notas) {
                suma += n;
            }
            String palabra = notas.size() == 1 ? " nota" : " notas";
            System.out.printf("%s: %d%s, promedio %.1f%n", ramo, notas.size(), palabra, suma / notas.size());
        }
    }
}
```

<!-- explicacion -->
Guardar todas las notas en una lista por ramo permite calcular después lo que se necesite: el promedio, la más alta o cuántas son rojas. Si solo te interesara el promedio, bastarían dos mapas, uno con la suma y otro con la cantidad.
