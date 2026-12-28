---
title: Área y perímetro
difficulty: facil
minutes: 5
tags:
  - Integer.parseInt
  - operadores
summary: Calcula el área y el perímetro de un rectángulo.
hints:
  - 'Lee cada número con Integer.parseInt(lector.readLine()): una vez para la base y otra para la altura.'
  - text: El perímetro es 2 * base + 2 * altura.
    after: 2
tests:
  - in: |-
      3
      4
    out: |
      Área: 12
      Perímetro: 14
  - in: |-
      10
      1
    out: |
      Área: 10
      Perímetro: 22
  - in: |-
      7
      7
    hidden: true
    out: |
      Área: 49
      Perímetro: 28
---

Lee la base y la altura de un rectángulo, dos enteros, uno por línea, y muestra su área y su perímetro.

Con esta entrada:

```text
3
4
```

la salida es:

```output
Área: 12
Perímetro: 14
```

<!-- solucion -->
```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        int base = Integer.parseInt(lector.readLine());
        int altura = Integer.parseInt(lector.readLine());
        System.out.println("Área: " + base * altura);
        System.out.println("Perímetro: " + (2 * base + 2 * altura));
    }
}
```

<!-- explicacion -->
`readLine` entrega textos, así que cada uno pasa por `Integer.parseInt` antes de calcular. En la primera línea que se muestra no hacen falta paréntesis: `*` se calcula antes que `+`, así que primero se multiplica y después se une al texto. En la segunda sí: sin ellos, Java uniría `"Perímetro: " + 2 * base` como texto y después le pegaría el resto.

<!-- pasos -->
1. Lee la base y la altura, y convierte cada línea en un entero.
2. El área es una multiplicada por la otra.
3. El perímetro es la suma de los cuatro lados.
4. Muestra cada resultado con su nombre adelante.

<!-- ojo -->
La suma del perímetro va entre paréntesis: después de un texto, el signo más une en vez de sumar.
