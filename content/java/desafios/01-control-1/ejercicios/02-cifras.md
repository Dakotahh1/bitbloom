---
title: Cifras de un número
difficulty: media
minutes: 12
tags:
  - while
  - módulo
summary: Cuenta, suma e invierte las cifras de un número.
tests:
  - in: '4071'
    out: |
      Cifras: 4
      Suma: 12
      Al revés: 1704
  - in: '9'
    out: |
      Cifras: 1
      Suma: 9
      Al revés: 9
  - in: '120'
    out: |
      Cifras: 3
      Suma: 3
      Al revés: 21
  - in: '2147483'
    hidden: true
    out: |
      Cifras: 7
      Suma: 29
      Al revés: 3847412
  - in: '1000'
    hidden: true
    out: |
      Cifras: 4
      Suma: 1
      Al revés: 1
---

Lee un entero positivo y muestra cuántas cifras tiene, cuánto suman y el número con las cifras al revés. Los ceros que queden al principio del número invertido no se muestran.

Con la entrada `4071`, la salida es:

```output
Cifras: 4
Suma: 12
Al revés: 1704
```

Con `120`:

```output
Cifras: 3
Suma: 3
Al revés: 21
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int cifras = 0;
        int suma = 0;
        int alReves = 0;
        while (n > 0) {
            int ultima = n % 10;
            cifras++;
            suma += ultima;
            alReves = alReves * 10 + ultima;
            n = n / 10;
        }
        System.out.println("Cifras: " + cifras);
        System.out.println("Suma: " + suma);
        System.out.println("Al revés: " + alReves);
    }
}
```

<!-- explicacion -->
`n % 10` entrega la última cifra y `n / 10` la quita. Para invertir, cada cifra nueva empuja las anteriores un lugar a la izquierda: `alReves * 10 + ultima`. Como `alReves` es un número, los ceros del principio desaparecen solos.
