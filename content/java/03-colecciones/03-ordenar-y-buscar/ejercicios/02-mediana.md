---
title: Mediana
difficulty: facil
minutes: 8
tags:
  - ordenar
summary: Encuentra el valor del medio de una lista de números.
hints:
  - Ordena la lista. Si la cantidad n es impar, la mediana es el elemento n / 2.
  - text: Si n es par, es el promedio de los elementos n / 2 - 1 y n / 2. Divide por 2.0 para no perder el .5.
    after: 2
tests:
  - in: 7 1 5 3 9
    out: |
      Mediana: 5.0
  - in: 4 10 2 8
    out: |
      Mediana: 6.0
  - in: '6'
    hidden: true
    out: |
      Mediana: 6.0
  - in: 5 5 1 2
    hidden: true
    out: |
      Mediana: 3.5
---

Lee números enteros hasta que se acabe la entrada y muestra su mediana con un decimal. La mediana es el valor que queda al medio cuando se ordenan. Si la cantidad es par, es el promedio de los dos del medio.

Con la entrada `7 1 5 3 9`, la salida es:

```output
Mediana: 5.0
```

Con `4 10 2 8`:

```output
Mediana: 6.0
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> v = new ArrayList<>();
        while (sc.hasNextInt()) {
            v.add(sc.nextInt());
        }
        Collections.sort(v);
        int n = v.size();
        double mediana;
        if (n % 2 == 1) {
            mediana = v.get(n / 2);
        } else {
            mediana = (v.get(n / 2 - 1) + v.get(n / 2)) / 2.0;
        }
        System.out.printf("Mediana: %.1f%n", mediana);
    }
}
```

<!-- explicacion -->
A diferencia del promedio, a la mediana no la mueve un valor extremo: la mediana de `1 2 1000` es 2, y su promedio, 334.3. Por eso se usa para sueldos o precios de casas, donde unos pocos valores muy altos inflarían el promedio.
