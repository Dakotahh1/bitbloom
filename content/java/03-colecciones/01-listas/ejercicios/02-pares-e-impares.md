---
title: Pares e impares
difficulty: facil
minutes: 6
tags:
  - ArrayList
  - Integer
summary: Separa los números que llegan en dos listas.
hints:
  - Crea dos ArrayList<Integer> y lee con hasNextInt hasta que se acabe la entrada.
  - text: Una lista se muestra con println directamente, con corchetes y comas.
    after: 2
tests:
  - in: 4 7 10 3 8
    out: |
      Pares: [4, 10, 8]
      Impares: [7, 3]
  - in: '5'
    out: |
      Pares: []
      Impares: [5]
  - in: -2 -3 0 11 6 6
    hidden: true
    out: |
      Pares: [-2, 0, 6, 6]
      Impares: [-3, 11]
---

Lee números enteros hasta que se acabe la entrada y sepáralos en dos listas, pares e impares, en el orden en que llegaron. Muestra las dos listas.

Con la entrada `4 7 10 3 8`, la salida es:

```output
Pares: [4, 10, 8]
Impares: [7, 3]
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> pares = new ArrayList<>();
        ArrayList<Integer> impares = new ArrayList<>();
        while (sc.hasNextInt()) {
            int n = sc.nextInt();
            if (n % 2 == 0) {
                pares.add(n);
            } else {
                impares.add(n);
            }
        }
        System.out.println("Pares: " + pares);
        System.out.println("Impares: " + impares);
    }
}
```

<!-- explicacion -->
Con una lista no hace falta saber cuántos números vienen ni cuántos van a ser pares. Una lista vacía se muestra como `[]`. Recuerda que con negativos `n % 2` puede dar `-1`, por eso se pregunta por `== 0`.
