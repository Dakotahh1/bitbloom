---
title: Billetes y monedas
difficulty: dificil
minutes: 12
tags:
  - división entera
  - módulo
summary: Reparte un monto en billetes y monedas, de mayor a menor.
hints:
  - 'Para cada valor, de mayor a menor: cuántos caben es monto / valor, y lo que queda es monto % valor.'
  - text: 'Después de cada valor, guarda lo que queda en la misma variable: monto = monto % 10000;'
    after: 2
tests:
  - in: '18750'
    out: |
      10000: 1
      5000: 1
      1000: 3
      500: 1
      100: 2
      Resto: 50
  - in: '100'
    out: |
      10000: 0
      5000: 0
      1000: 0
      500: 0
      100: 1
      Resto: 0
  - in: '99999'
    hidden: true
    out: |
      10000: 9
      5000: 1
      1000: 4
      500: 1
      100: 4
      Resto: 99
  - in: '40'
    hidden: true
    out: |
      10000: 0
      5000: 0
      1000: 0
      500: 0
      100: 0
      Resto: 40
---

Un cajero entrega billetes de $10.000, $5.000 y $1.000, y monedas de $500 y $100. Lee un monto entero y muestra cuántos de cada uno entrega, del más grande al más chico, usando siempre la mayor cantidad posible del más grande. Lo que no alcanza a $100 se muestra al final como resto.

Con la entrada `18750`, la salida es:

```output
10000: 1
5000: 1
1000: 3
500: 1
100: 2
Resto: 50
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int monto = sc.nextInt();
        System.out.println("10000: " + monto / 10000);
        monto = monto % 10000;
        System.out.println("5000: " + monto / 5000);
        monto = monto % 5000;
        System.out.println("1000: " + monto / 1000);
        monto = monto % 1000;
        System.out.println("500: " + monto / 500);
        monto = monto % 500;
        System.out.println("100: " + monto / 100);
        System.out.println("Resto: " + monto % 100);
    }
}
```

<!-- explicacion -->
Cada `%` deja en `monto` solo lo que falta repartir, así que el siguiente valor trabaja con eso. Es el mismo patrón que usarías en C o en Python; cuando veas ciclos y arreglos, vas a poder recorrer los valores en vez de repetir dos líneas por cada uno.
