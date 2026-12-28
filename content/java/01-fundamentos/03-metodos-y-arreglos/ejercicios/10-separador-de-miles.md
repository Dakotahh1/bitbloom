---
title: Separador de miles
difficulty: dificil
minutes: 15
tags:
  - StringBuilder
  - long
  - hasNextInt
summary: Escribe montos con un punto cada tres cifras usando StringBuilder.insert.
hints:
  - String.valueOf(monto) entrega las cifras como texto. Con new StringBuilder(texto) puedes insertarles puntos.
  - text: Los puntos van cada tres cifras contando desde la derecha. Parte en la posición largo - 3 y retrocede de a 3 mientras la posición sea mayor que 0.
    after: 2
  - text: sb.insert(i, '.') agrega el punto en la posición i y corre el resto hacia la derecha.
    after: 3
  - text: El total puede no caber en un int. Súmalo en un long y haz que el método reciba un long; un int se convierte solo.
    after: 4
tests:
  - in: 1234567 500 1000 999999 0
    out: |
      $1.234.567
      $500
      $1.000
      $999.999
      $0
      Total: $2.236.066
  - in: 2000000000 2000000000
    out: |
      $2.000.000.000
      $2.000.000.000
      Total: $4.000.000.000
  - in: ''
    hidden: true
    out: |
      Total: $0
  - in: 12 345 6789 10000 100000
    hidden: true
    out: |
      $12
      $345
      $6.789
      $10.000
      $100.000
      Total: $117.146
---

En Chile los miles se separan con un punto: `$1.234.567`. Lee montos enteros, que no son negativos, hasta que se acabe la entrada. Muestra cada uno con el signo `$` y sus puntos, y al final el total de todos, escrito igual. El total puede pasar del máximo de un `int`.

Haz el formato en un método `conPuntos(long monto)` que use `StringBuilder.insert`.

Con la entrada `1234567 500 1000 999999 0`, la salida es:

```output
$1.234.567
$500
$1.000
$999.999
$0
Total: $2.236.066
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static String conPuntos(long monto) {
        StringBuilder sb = new StringBuilder(String.valueOf(monto));
        for (int i = sb.length() - 3; i > 0; i -= 3) {
            sb.insert(i, '.');
        }
        return "$" + sb;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long total = 0;
        while (sc.hasNextInt()) {
            int monto = sc.nextInt();
            System.out.println(conPuntos(monto));
            total += monto;
        }
        System.out.println("Total: " + conPuntos(total));
    }
}
```

<!-- explicacion -->
Se inserta de derecha a izquierda para que cada punto nuevo no corra las posiciones que faltan: con `1234567`, el primer punto entra en la posición 4 y el segundo en la 1. Si partieras por la izquierda, tendrías que corregir cada posición por los puntos ya insertados. Al llamar `conPuntos(monto)` con un `int`, Java lo convierte solo en `long`, porque no se pierde nada. Para el total, 4.000 millones no caben en un `int`. `printf` tiene `%,d` para separar miles, pero usa la configuración del computador y en muchos sale con coma; armarlo a mano asegura el punto.

<!-- pasos -->
1. En el método, pasa el monto a un texto que se pueda modificar.
2. Parte tres cifras antes del final e inserta un punto. Sigue hacia el comienzo, de tres en tres.
3. Detente antes de llegar al comienzo, para que no quede un punto adelante.
4. En el principal, muestra cada monto con su formato y súmalo al total.

<!-- ojo -->
El total puede no caber en un int, aunque cada monto sí quepa.
