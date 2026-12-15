---
title: Suma hasta el cero
difficulty: media
minutes: 8
tags:
  - while
  - acumulador
summary: Suma números hasta que llegue un cero.
hints:
  - Lee el primer número antes del ciclo y repite mientras no sea 0, leyendo el siguiente al final de cada vuelta.
  - text: Lleva dos variables, una para la suma y otra para la cantidad. Si al final la cantidad es 0, no hubo números.
    after: 2
tests:
  - in: 4 5 6 0
    out: |
      Cantidad: 3
      Suma: 15
  - in: '0'
    out: |
      No hay números
  - in: -2 2 10 0
    hidden: true
    out: |
      Cantidad: 3
      Suma: 10
---

Lee números enteros hasta que llegue un 0, que no cuenta. Muestra cuántos números llegaron y cuánto suman. Si el primero ya es 0, muestra `No hay números`.

Con la entrada `4 5 6 0`, la salida es:

```output
Cantidad: 3
Suma: 15
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int suma = 0;
        int cantidad = 0;
        int n = sc.nextInt();
        while (n != 0) {
            suma += n;
            cantidad++;
            n = sc.nextInt();
        }
        if (cantidad == 0) {
            System.out.println("No hay números");
        } else {
            System.out.println("Cantidad: " + cantidad);
            System.out.println("Suma: " + suma);
        }
    }
}
```

<!-- explicacion -->
Leer antes del ciclo y otra vez al final de cada vuelta hace que el 0 nunca entre a la suma. Fíjate en el caso con negativos: la condición es `n != 0` y no `n > 0`, porque un negativo también es un dato.
