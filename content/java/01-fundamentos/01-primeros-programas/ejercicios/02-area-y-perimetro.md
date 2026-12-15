---
title: Área y perímetro
difficulty: facil
minutes: 5
tags:
  - nextInt
  - operadores
summary: Calcula el área y el perímetro de un rectángulo.
hints:
  - Lee la base y la altura con dos llamadas a nextInt.
  - text: El perímetro es 2 * base + 2 * altura.
    after: 2
tests:
  - in: 3 4
    out: |
      Área: 12
      Perímetro: 14
  - in: 10 1
    out: |
      Área: 10
      Perímetro: 22
  - in: 7 7
    hidden: true
    out: |
      Área: 49
      Perímetro: 28
---

Lee la base y la altura de un rectángulo, dos enteros, y muestra su área y su perímetro.

Con la entrada `3 4`, la salida es:

```output
Área: 12
Perímetro: 14
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int base = sc.nextInt();
        int altura = sc.nextInt();
        System.out.println("Área: " + base * altura);
        System.out.println("Perímetro: " + (2 * base + 2 * altura));
    }
}
```

<!-- explicacion -->
En la primera línea no hacen falta paréntesis: `*` se calcula antes que `+`, así que primero se multiplica y después se une al texto. En la segunda sí: sin ellos, Java uniría `"Perímetro: " + 2 * base` como texto y después le pegaría el resto.
