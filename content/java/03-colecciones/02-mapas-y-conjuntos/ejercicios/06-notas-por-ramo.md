---
title: Notas por ramo
difficulty: media
minutes: 12
tags:
  - TreeMap en atributos
  - listas como valores
summary: Escribe una libreta que agrupa las notas de cada ramo en un mapa de listas.
hints:
  - El atributo es un TreeMap<String, ArrayList<Double>>. La primera vez que aparece un ramo, créale su lista vacía con put.
  - text: notas.get(ramo) entrega la lista misma, no una copia, así que notas.get(ramo).add(nota) agrega dentro del mapa.
    after: 2
  - text: mostrar recorre las claves y usa promedio(ramo), el otro método de la clase.
    after: 3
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

Escribe una clase `Libreta` que guarde las notas de cada ramo en un `TreeMap` privado, de cada ramo a la lista de sus notas, con estos métodos:

- `anotar(ramo, nota)` agrega la nota a la lista del ramo;
- `promedio(ramo)` devuelve el promedio de ese ramo;
- `mostrar()` muestra cada ramo, en orden alfabético, con cuántas notas tiene y su promedio con un decimal.

Después, lee pares de ramo, una palabra, y nota hasta que se acabe la entrada, y muestra la libreta.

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

class Libreta {
    private TreeMap<String, ArrayList<Double>> notas = new TreeMap<>();

    public void anotar(String ramo, double nota) {
        if (!notas.containsKey(ramo)) {
            notas.put(ramo, new ArrayList<>());
        }
        notas.get(ramo).add(nota);
    }

    public double promedio(String ramo) {
        ArrayList<Double> lista = notas.get(ramo);
        double suma = 0;
        for (double n : lista) {
            suma += n;
        }
        return suma / lista.size();
    }

    public void mostrar() {
        for (String ramo : notas.keySet()) {
            int cantidad = notas.get(ramo).size();
            String palabra = cantidad == 1 ? "nota" : "notas";
            System.out.printf("%s: %d %s, promedio %.1f%n", ramo, cantidad, palabra, promedio(ramo));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Libreta libreta = new Libreta();
        while (sc.hasNext()) {
            String ramo = sc.next();
            double nota = sc.nextDouble();
            libreta.anotar(ramo, nota);
        }
        libreta.mostrar();
    }
}
```

<!-- explicacion -->
Guardar todas las notas en una lista por ramo permite agregarle a la clase lo que se necesite después, como la nota más alta o cuántas son rojas, sin cambiar el `main`. Dentro de `mostrar`, la llamada `promedio(ramo)` no lleva objeto delante: un método puede llamar a otro del mismo objeto directamente.

<!-- pasos -->
1. Cada ramo guarda una lista de notas. Si el ramo es nuevo, crea primero su lista vacía.
2. Agrega la nota a la lista de ese ramo.
3. El promedio suma las notas de la lista y divide por cuántas hay.
4. Para mostrar, recorre los ramos, que ya salen en orden alfabético.

<!-- ojo -->
Fíjate en cómo se escribe la palabra nota cuando hay una sola.
