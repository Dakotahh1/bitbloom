---
title: Al revés
difficulty: facil
minutes: 6
tags:
  - arreglos
summary: Muestra una lista de números en el orden contrario.
hints:
  - Lee n, crea un arreglo de ese tamaño y llénalo con un for.
  - text: Recorre el arreglo desde la posición n - 1 hasta la 0, restando 1 en cada vuelta.
    after: 2
tests:
  - in: |-
      5
      1 2 3 4 5
    out: |
      5 4 3 2 1
  - in: |-
      1
      7
    out: |
      7
  - in: |-
      4
      -1 0 10 3
    hidden: true
    out: |
      3 10 0 -1
---

Lee un entero `n` y después `n` números enteros. Muéstralos en una línea, en el orden contrario al que llegaron, separados por un espacio.

Con esta entrada:

```text
5
1 2 3 4 5
```

la salida es:

```output
5 4 3 2 1
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = sc.nextInt();
        }
        for (int i = n - 1; i >= 0; i--) {
            System.out.print(v[i]);
            if (i > 0) {
                System.out.print(" ");
            }
        }
        System.out.println();
    }
}
```

<!-- explicacion -->
Para mostrar al revés hay que guardar todos los números primero: el último en llegar es el primero en salir. El espacio se muestra solo si todavía queda un número por mostrar, así la línea no termina en un espacio.
