---
title: Nota final
difficulty: media
minutes: 8
tags:
  - double
  - printf
summary: Calcula una nota final con ponderaciones.
hints:
  - La nota es 0.3 * c1 + 0.3 * c2 + 0.4 * examen.
  - text: 'Muestra el resultado con printf("Nota final: %.1f%n", nota);'
    after: 2
tests:
  - in: 5.0 6.0 4.5
    out: |
      Nota final: 5.1
  - in: 7.0 7.0 7.0
    out: |
      Nota final: 7.0
  - in: 3.2 4.8 6.1
    hidden: true
    out: |
      Nota final: 4.8
  - in: 1.0 1.0 1.0
    hidden: true
    out: |
      Nota final: 1.0
---

En un ramo hay dos certámenes que valen 30 % cada uno y un examen que vale 40 %. Lee las tres notas en ese orden y muestra la nota final con un decimal.

Con la entrada `5.0 6.0 4.5`, la salida es:

```output
Nota final: 5.1
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double c1 = sc.nextDouble();
        double c2 = sc.nextDouble();
        double examen = sc.nextDouble();
        double nota = 0.3 * c1 + 0.3 * c2 + 0.4 * examen;
        System.out.printf("Nota final: %.1f%n", nota);
    }
}
```

<!-- explicacion -->
Los porcentajes se escriben como decimales: 30 % es `0.3`. `printf` redondea al mostrar, pero la variable `nota` guarda el valor completo, que es lo que conviene si después lo usas en otros cálculos.
