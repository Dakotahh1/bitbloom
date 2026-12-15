---
title: Lista de compras
difficulty: facil
minutes: 6
tags:
  - ArrayList
  - contains
summary: Arma una lista de compras sin productos repetidos.
hints:
  - Lee palabras hasta fin y agrega cada una solo si la lista no la contiene.
  - text: Para numerar, recorre la lista con un for e índice, mostrando i + 1.
    after: 2
tests:
  - in: pan leche huevos pan arroz leche fin
    out: |
      1. pan
      2. leche
      3. huevos
      4. arroz
      Productos: 4
  - in: fin
    out: |
      Productos: 0
  - in: Pan pan PAN fin
    hidden: true
    out: |
      1. Pan
      2. pan
      3. PAN
      Productos: 3
---

Lee productos, una palabra cada uno, hasta `fin`. Si un producto ya está en la lista, no lo agregues de nuevo; las mayúsculas cuentan, así que `Pan` y `pan` son distintos. Muestra la lista numerada y cuántos productos tiene.

Con la entrada `pan leche huevos pan arroz leche fin`, la salida es:

```output
1. pan
2. leche
3. huevos
4. arroz
Productos: 4
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> lista = new ArrayList<>();
        String p = sc.next();
        while (!p.equals("fin")) {
            if (!lista.contains(p)) {
                lista.add(p);
            }
            p = sc.next();
        }
        for (int i = 0; i < lista.size(); i++) {
            System.out.println((i + 1) + ". " + lista.get(i));
        }
        System.out.println("Productos: " + lista.size());
    }
}
```

<!-- explicacion -->
`contains` recorre la lista comparando con `equals`, así que distingue mayúsculas. Si no quisieras distinguirlas, podrías guardar cada palabra en minúsculas con `toLowerCase()` antes de revisar.
