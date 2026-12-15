---
title: Áreas con sobrecarga
difficulty: facil
minutes: 8
tags:
  - sobrecarga
  - métodos
summary: Escribe tres métodos con el mismo nombre que calculan áreas distintas según sus parámetros.
hints:
  - Los tres métodos se llaman area y devuelven un double. Lo que cambia es cuántos parámetros reciben.
  - text: El del círculo es Math.PI * radio * radio, y el del trapecio, (baseMayor + baseMenor) * altura / 2.
    after: 2
tests:
  - in: |-
      circulo 1
      rectangulo 3 4.5
      trapecio 6 4 2
      fin
    out: |
      circulo: 3.14
      rectangulo: 13.50
      trapecio: 10.00
  - in: |-
      circulo 2.5
      fin
    out: |
      circulo: 19.63
  - in: |-
      trapecio 5 5 3
      rectangulo 0 7
      circulo 10
      fin
    hidden: true
    out: |
      trapecio: 15.00
      rectangulo: 0.00
      circulo: 314.16
---

El `main` ya está escrito. Completa la clase con tres métodos `static` que se llamen todos `area`:

- `area(double radio)`: el área de un círculo, π · r²;
- `area(double base, double altura)`: el área de un rectángulo;
- `area(double baseMayor, double baseMenor, double altura)`: el área de un trapecio, (B + b) · h / 2.

El `main` lee figuras hasta `fin` y muestra el área de cada una con dos decimales.

Con esta entrada:

```text
circulo 1
rectangulo 3 4.5
trapecio 6 4 2
fin
```

la salida es:

```output
circulo: 3.14
rectangulo: 13.50
trapecio: 10.00
```

<!-- plantilla -->
```java
import java.util.Scanner;

public class Main {
    // Escribe aquí los tres métodos area.

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String figura = sc.next();
        while (!figura.equals("fin")) {
            double resultado;
            if (figura.equals("circulo")) {
                resultado = area(sc.nextDouble());
            } else if (figura.equals("rectangulo")) {
                resultado = area(sc.nextDouble(), sc.nextDouble());
            } else {
                resultado = area(sc.nextDouble(), sc.nextDouble(), sc.nextDouble());
            }
            System.out.printf("%s: %.2f%n", figura, resultado);
            figura = sc.next();
        }
    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static double area(double radio) {
        return Math.PI * radio * radio;
    }

    static double area(double base, double altura) {
        return base * altura;
    }

    static double area(double baseMayor, double baseMenor, double altura) {
        return (baseMayor + baseMenor) * altura / 2;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String figura = sc.next();
        while (!figura.equals("fin")) {
            double resultado;
            if (figura.equals("circulo")) {
                resultado = area(sc.nextDouble());
            } else if (figura.equals("rectangulo")) {
                resultado = area(sc.nextDouble(), sc.nextDouble());
            } else {
                resultado = area(sc.nextDouble(), sc.nextDouble(), sc.nextDouble());
            }
            System.out.printf("%s: %.2f%n", figura, resultado);
            figura = sc.next();
        }
    }
}
```

<!-- explicacion -->
El compilador elige el método según cuántos argumentos le pasas, así que las tres llamadas a `area` del `main` van a métodos distintos. En C tendrías que inventar tres nombres, como `area_circulo`, y en Python la última definición reemplazaría a las anteriores. Hay otro detalle propio de Java: los argumentos se evalúan siempre de izquierda a derecha, así que en `area(sc.nextDouble(), sc.nextDouble())` el primer número leído es la base. En C ese orden no está garantizado.
