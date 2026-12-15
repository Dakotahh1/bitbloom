---
title: Ventas por vendedor
difficulty: facil
minutes: 10
tags:
  - TreeMap
  - acumular
summary: Suma las ventas de cada vendedor y encuentra al mejor.
tests:
  - in: |-
      Ana 15000
      Luis 8000
      Ana 5000
      Bruno 20000
      Luis 12000
    out: |
      Ana: $20000 en 2 ventas
      Bruno: $20000 en 1 venta
      Luis: $20000 en 2 ventas
      Mejor vendedor: Ana
  - in: Pip 100
    out: |
      Pip: $100 en 1 venta
      Mejor vendedor: Pip
  - in: |-
      zoe 10
      bea 10
      zoe 5
      bea 5
    hidden: true
    out: |
      bea: $15 en 2 ventas
      zoe: $15 en 2 ventas
      Mejor vendedor: bea
---

Lee ventas hasta que se acabe la entrada, cada una con el nombre del vendedor, una palabra, y el monto. Muestra cada vendedor en orden alfabético con su total y cuántas ventas hizo, y al final el vendedor con el mayor total. Si hay empate, el primero en orden alfabético.

Con esta entrada:

```text
Ana 15000
Luis 8000
Ana 5000
Bruno 20000
Luis 12000
```

la salida es:

```output
Ana: $20000 en 2 ventas
Bruno: $20000 en 1 venta
Luis: $20000 en 2 ventas
Mejor vendedor: Ana
```

<!-- solucion -->
```java
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<String, Integer> totales = new TreeMap<>();
        TreeMap<String, Integer> cantidades = new TreeMap<>();
        while (sc.hasNext()) {
            String vendedor = sc.next();
            int monto = sc.nextInt();
            totales.put(vendedor, totales.getOrDefault(vendedor, 0) + monto);
            cantidades.put(vendedor, cantidades.getOrDefault(vendedor, 0) + 1);
        }
        String mejor = null;
        for (String v : totales.keySet()) {
            int n = cantidades.get(v);
            System.out.println(v + ": $" + totales.get(v) + " en " + n + (n == 1 ? " venta" : " ventas"));
            if (mejor == null || totales.get(v) > totales.get(mejor)) {
                mejor = v;
            }
        }
        System.out.println("Mejor vendedor: " + mejor);
    }
}
```

<!-- explicacion -->
Como el `TreeMap` entrega los vendedores en orden alfabético, cambiar de mejor solo cuando el total es estrictamente mayor deja ganar al primero en un empate, como en el ejemplo, donde los tres suman lo mismo. Comparar `totales.get(v) > totales.get(mejor)` es seguro porque `>` convierte los `Integer` a `int`; con `==` habría que usar `equals`.
