---
title: El mayor de tres
difficulty: facil
minutes: 5
tags:
  - if
  - else if
summary: Encuentra el mayor de tres números.
hints:
  - Guarda el primero como el mayor y compáralo con los otros dos.
  - text: Con if (b > mayor) mayor = b; y lo mismo con c, no necesitas revisar todas las combinaciones.
    after: 2
tests:
  - in: 3 9 4
    out: |
      Mayor: 9
  - in: 5 5 2
    out: |
      Mayor: 5
  - in: -1 -7 -3
    hidden: true
    out: |
      Mayor: -1
  - in: 8 8 8
    hidden: true
    out: |
      Mayor: 8
---

Lee tres números enteros y muestra el mayor.

Con la entrada `3 9 4`, la salida es:

```output
Mayor: 9
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        int mayor = a;
        if (b > mayor) {
            mayor = b;
        }
        if (c > mayor) {
            mayor = c;
        }
        System.out.println("Mayor: " + mayor);
    }
}
```

<!-- explicacion -->
Partir con un candidato y corregirlo es más corto que comparar todas las combinaciones, y sirve igual cuando hay números repetidos. También existe `Math.max(a, Math.max(b, c))`, que hace lo mismo en una línea.
